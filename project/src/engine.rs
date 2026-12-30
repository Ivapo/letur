//! The one door to `md2pdf-core`, and the guard on it. `mpdf-003` Phase 34.
//!
//! **A document can make the converter panic**, and two are known to. The fault
//! is another library's, below `core`, and the next one will be too, so nothing
//! here knows which text does it: every question goes through [`Engine`], and a
//! panic on the far side comes back as a [`Failed`] whose sentence is
//! [`CRASHED`]. From there it is an error like any other — the last good page
//! stays, the window says why, and the next good text redraws.
//!
//! **The guard is inside the door and not round a compile**, because a compile
//! is not the only thing that asks. The climb to a project's root and the search
//! for its main read markdown through [`Engine::section_paths`] before anything
//! has been planned, and a guard further out leaves an open that never answers.
//! It is also inside every lock: a host asks while it holds its preview, and a
//! panic that never leaves this file poisons nothing.
//!
//! **A call past the door does not build.** `app` and `web` do not depend on the
//! engine in what they ship, and `clippy.toml` beside this crate refuses its
//! seven functions everywhere here but in [`in_process`].

use std::panic::{AssertUnwindSafe, catch_unwind};

use md2pdf_core::{Asset, BibliographyRef, ImageRef, Rendered, SectionRef};

/// What the window says when the converter crashed: `specs/desktop_app_spec.md`
/// OQ-23, the author's words.
///
/// **No panic text and no path.** Those go where Rust's own hook puts them,
/// standard error, which a developer running the binary reads and an author
/// never sees. The *if* is needed: a document that crashes as it is opened has
/// no page to keep.
pub const CRASHED: &str = "the converter crashed on this document. The fault is in the \
     converter, not in what you wrote. If a page is showing, it is the last good one.";

/// One question to the engine, borrowing everything it reads.
pub enum Ask<'a> {
    /// Which sections does this text name?
    Sections { markdown: &'a str },
    /// Which images does the assembled document name?
    Images {
        markdown: &'a str,
        sections: &'a [Asset],
    },
    /// Which bibliography does it declare?
    Bibliography {
        markdown: &'a str,
        sections: &'a [Asset],
    },
    /// Its page, and where each heading landed.
    Pdf {
        markdown: &'a str,
        assets: &'a [Asset],
    },
}

/// What came back: the answer to the [`Ask`] of the same name, or why not.
pub enum Answer {
    Sections(Vec<SectionRef>),
    Images(Vec<ImageRef>),
    Bibliography(Option<BibliographyRef>),
    Pdf(Rendered),
    Failed(Failed),
}

impl Answer {
    /// Why there is no answer. **An answer to another question is a crash**: it
    /// says the converter on the far side is broken, and nothing about the text.
    fn failed(self) -> Failed {
        match self {
            Answer::Failed(failed) => failed,
            _ => Failed::crash(),
        }
    }
}

/// Why the engine did not answer: it refused the document, or it crashed.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Failed {
    /// The sentence the window shows: the engine's own, or [`CRASHED`].
    pub message: String,
    /// The URL when the engine's error was `UnfetchedImage`, read off the typed
    /// error before it becomes a sentence. `crate::document::Render::refused`
    /// is what it is for.
    pub url: Option<String>,
    /// Was it a crash? Only `crate::document::discover_main` asks: a text that
    /// crashes may have been a master, and nobody can say.
    pub crashed: bool,
}

impl Failed {
    /// The converter crashed. Nothing about where or on what, on purpose.
    pub fn crash() -> Self {
        Self {
            message: CRASHED.to_string(),
            url: None,
            crashed: true,
        }
    }
}

impl From<md2pdf_core::Error> for Failed {
    fn from(error: md2pdf_core::Error) -> Self {
        let url = match &error {
            md2pdf_core::Error::UnfetchedImage { url, .. } => Some(url.clone()),
            _ => None,
        };
        Self {
            message: error.to_string(),
            url,
            crashed: false,
        }
    }
}

/// How a host reaches a converter: one question in, one answer out.
///
/// A plain function pointer, so an [`Engine`] is `Copy` and crosses to a compile
/// thread with nothing shared.
pub type Convert = fn(&Ask<'_>) -> Answer;

/// The door. `crate::preview::Preview` holds one, and every path that asks the
/// engine anything asks through it.
#[derive(Clone, Copy)]
pub struct Engine(Convert);

impl Default for Engine {
    /// `md2pdf-core`, in this process, **on every target**.
    ///
    /// There is no `cfg(panic)` here, deliberately. The web module is built with
    /// `panic = "abort"`, where the guard compiles and catches nothing, so its
    /// documents convert and a crash traps as it always has. A default that
    /// answered [`Failed::crash`] wherever a panic aborts would refuse every
    /// document on the website.
    fn default() -> Self {
        Self(in_process)
    }
}

impl Engine {
    /// A converter of another kind: a test's, with a fault of its own, or one
    /// that lives somewhere else.
    pub fn new(convert: Convert) -> Self {
        Self(convert)
    }

    /// Ask, and turn a panic into an answer.
    ///
    /// **`AssertUnwindSafe` is honest here**: the question only borrows its
    /// input, and whatever the converter was building is dropped with the panic,
    /// so nothing half-written is ever seen again.
    fn ask(self, ask: Ask<'_>) -> Answer {
        catch_unwind(AssertUnwindSafe(|| (self.0)(&ask)))
            .unwrap_or_else(|_| Answer::Failed(Failed::crash()))
    }

    /// The sections a master's own text names, in the order it reads them.
    ///
    /// The engine never refuses this one, so the only `Err` is a crash.
    pub fn section_paths(self, markdown: &str) -> Result<Vec<SectionRef>, Failed> {
        match self.ask(Ask::Sections { markdown }) {
            Answer::Sections(named) => Ok(named),
            other => Err(other.failed()),
        }
    }

    /// The images the document names, once its sections are joined in.
    pub fn image_paths(self, markdown: &str, sections: &[Asset]) -> Result<Vec<ImageRef>, Failed> {
        match self.ask(Ask::Images { markdown, sections }) {
            Answer::Images(named) => Ok(named),
            other => Err(other.failed()),
        }
    }

    /// The bibliography the document declares, if it declares one.
    pub fn bibliography_path(
        self,
        markdown: &str,
        sections: &[Asset],
    ) -> Result<Option<BibliographyRef>, Failed> {
        match self.ask(Ask::Bibliography { markdown, sections }) {
            Answer::Bibliography(named) => Ok(named),
            other => Err(other.failed()),
        }
    }

    /// The page, and where each heading landed on it.
    pub fn pdf(self, markdown: &str, assets: &[Asset]) -> Result<Rendered, Failed> {
        match self.ask(Ask::Pdf { markdown, assets }) {
            Answer::Pdf(rendered) => Ok(rendered),
            other => Err(other.failed()),
        }
    }
}

/// `md2pdf-core` itself, unguarded: [`Engine::default`]'s converter, and **the
/// only function in this repository's shipped code that calls the engine**.
///
/// Public so that a converter with a fault of its own can answer everything
/// else as the real one does.
#[allow(clippy::disallowed_methods)]
pub fn in_process(ask: &Ask<'_>) -> Answer {
    match ask {
        Ask::Sections { markdown } => md2pdf_core::section_paths(markdown).map(Answer::Sections),
        Ask::Images { markdown, sections } => {
            md2pdf_core::image_paths(markdown, sections).map(Answer::Images)
        }
        Ask::Bibliography { markdown, sections } => {
            md2pdf_core::bibliography_path(markdown, sections).map(Answer::Bibliography)
        }
        Ask::Pdf { markdown, assets } => {
            md2pdf_core::md_to_pdf_with_anchors(markdown, assets).map(Answer::Pdf)
        }
    }
    .unwrap_or_else(|error| Answer::Failed(error.into()))
}

#[cfg(test)]
mod tests {
    use super::*;

    /// A converter that crashes on every question, in words an author must never
    /// read.
    fn crashes(_: &Ask<'_>) -> Answer {
        panic!("index out of bounds, at /somewhere/src/parse.rs:2199")
    }

    /// Case (d) of `mpdf-003` Phase 34. Each of the four methods answers the
    /// sentence, whole and alone, with no URL and marked a crash.
    #[test]
    fn a_crash_is_the_sentence_from_every_question() {
        let engine = Engine::new(crashes);
        let answers = [
            ("section_paths", engine.section_paths("# A\n").err()),
            ("image_paths", engine.image_paths("# A\n", &[]).err()),
            ("bibliography_path", engine.bibliography_path("# A\n", &[]).err()),
            ("pdf", engine.pdf("# A\n", &[]).err()),
        ];

        for (method, failed) in answers {
            let failed = failed.unwrap_or_else(|| panic!("{method} answered over a crash"));
            assert_eq!(failed, Failed::crash(), "{method}");
            for leaked in ["panicked", ".rs", "/"] {
                assert!(
                    !failed.message.contains(leaked),
                    "{method} says {leaked:?} to an author: {}",
                    failed.message
                );
            }
        }
    }
}
