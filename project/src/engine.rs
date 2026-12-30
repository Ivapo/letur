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
//!
//! **The far side need not be in this process.** Where a panic cannot be caught,
//! which is the browser, a host asks another instance and [`wire`] carries the
//! question there and the answer back. `ltr-001` Phase 5.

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
    /// There is no `cfg(panic)` here, deliberately. Where a panic aborts, the
    /// guard compiles and catches nothing, so this default converts and a crash
    /// takes the instance with it. **The web session does not use it**: since
    /// `ltr-001` Phase 5 it hands in an [`Engine::new`] that asks a second
    /// instance, and that one answers through [`wire::serve`].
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

/// A question and an answer as bytes, for a converter that is not in this
/// instance. `ltr-001` Phase 5.
///
/// **Everything is a length and then that many bytes**, and every number is a
/// little-endian `u32`: a tag, a count, a line, a page. The two ends are one
/// module on `wasm32`, so a length always fits, and there is no version to
/// carry because neither end can be older than the other.
///
/// **What does not read is a crash**, at both ends. It says the far side is
/// broken and nothing about the text, as an answer to another question does.
pub mod wire {
    use md2pdf_core::{Anchor, Location};

    use super::*;

    const SECTIONS: usize = 0;
    const IMAGES: usize = 1;
    const BIBLIOGRAPHY: usize = 2;
    const PDF: usize = 3;
    const FAILED: usize = 4;

    /// The bytes being written.
    #[derive(Default)]
    struct Out(Vec<u8>);

    impl Out {
        fn number(&mut self, number: usize) {
            self.0.extend((number as u32).to_le_bytes());
        }

        fn bytes(&mut self, bytes: &[u8]) {
            self.number(bytes.len());
            self.0.extend(bytes);
        }

        fn text(&mut self, text: &str) {
            self.bytes(text.as_bytes());
        }

        fn flag(&mut self, flag: bool) {
            self.number(flag.into());
        }

        /// A flag, and the value where there is one.
        fn option<T>(&mut self, value: Option<T>, write: impl FnOnce(&mut Self, T)) {
            self.flag(value.is_some());
            if let Some(value) = value {
                write(self, value);
            }
        }

        /// A count, and each of them.
        fn each<T>(&mut self, values: &[T], write: impl Fn(&mut Self, &T)) {
            self.number(values.len());
            for value in values {
                write(self, value);
            }
        }

        fn location(&mut self, location: &Location) {
            self.option(location.file.as_deref(), Self::text);
            self.number(location.line);
        }

        /// A path and where the document names it: three of the five answers.
        fn named(&mut self, path: &str, location: &Location) {
            self.text(path);
            self.location(location);
        }

        fn asset(&mut self, asset: &Asset) {
            self.text(&asset.path);
            self.bytes(&asset.bytes);
        }
    }

    /// The bytes still to be read. Every read is `None` past the end.
    struct In<'a>(&'a [u8]);

    impl<'a> In<'a> {
        fn number(&mut self) -> Option<usize> {
            let (number, rest) = self.0.split_first_chunk::<4>()?;
            self.0 = rest;
            Some(u32::from_le_bytes(*number) as usize)
        }

        fn bytes(&mut self) -> Option<&'a [u8]> {
            let length = self.number()?;
            let (bytes, rest) = self.0.split_at_checked(length)?;
            self.0 = rest;
            Some(bytes)
        }

        fn text(&mut self) -> Option<&'a str> {
            std::str::from_utf8(self.bytes()?).ok()
        }

        fn string(&mut self) -> Option<String> {
            self.text().map(str::to_string)
        }

        fn flag(&mut self) -> Option<bool> {
            match self.number()? {
                0 => Some(false),
                1 => Some(true),
                _ => None,
            }
        }

        fn option<T>(&mut self, read: impl FnOnce(&mut Self) -> Option<T>) -> Option<Option<T>> {
            if self.flag()? {
                read(self).map(Some)
            } else {
                Some(None)
            }
        }

        fn each<T>(&mut self, read: impl Fn(&mut Self) -> Option<T>) -> Option<Vec<T>> {
            let count = self.number()?;
            (0..count).map(|_| read(self)).collect()
        }

        fn location(&mut self) -> Option<Location> {
            Some(Location {
                file: self.option(Self::string)?,
                line: self.number()?,
            })
        }

        fn asset(&mut self) -> Option<Asset> {
            Some(Asset {
                path: self.string()?,
                bytes: self.bytes()?.to_vec(),
            })
        }

        /// The value, if it was all there was: bytes left over were not written
        /// by [`Out`].
        fn all<T>(self, value: T) -> Option<T> {
            self.0.is_empty().then_some(value)
        }
    }

    /// The question, to be handed across.
    pub fn ask(ask: &Ask<'_>) -> Vec<u8> {
        let (tag, markdown, assets) = match ask {
            Ask::Sections { markdown } => (SECTIONS, markdown, &[][..]),
            Ask::Images { markdown, sections } => (IMAGES, markdown, *sections),
            Ask::Bibliography { markdown, sections } => (BIBLIOGRAPHY, markdown, *sections),
            Ask::Pdf { markdown, assets } => (PDF, markdown, *assets),
        };

        let mut out = Out::default();
        out.number(tag);
        out.text(markdown);
        out.each(assets, Out::asset);
        out.0
    }

    /// The far side: read a question, ask the engine **in this process**, and
    /// write its answer. A panic is not caught here on `wasm32`, and is not meant
    /// to be: it ends this instance, and the caller reads that as the crash.
    pub fn serve(question: &[u8]) -> Vec<u8> {
        write(&asked(question, in_process).unwrap_or_else(|| Answer::Failed(Failed::crash())))
    }

    /// The question in `bytes`, put to `convert`. A closure and not a value
    /// returned, because an [`Ask`] borrows its assets and they are read here.
    fn asked<T>(bytes: &[u8], convert: impl FnOnce(&Ask<'_>) -> T) -> Option<T> {
        let mut bytes = In(bytes);
        let tag = bytes.number()?;
        let markdown = bytes.text()?;
        let assets = bytes.each(In::asset)?;
        let (sections, assets) = (&assets[..], &assets[..]);
        let ask = match tag {
            SECTIONS => Ask::Sections { markdown },
            IMAGES => Ask::Images { markdown, sections },
            BIBLIOGRAPHY => Ask::Bibliography { markdown, sections },
            PDF => Ask::Pdf { markdown, assets },
            _ => return None,
        };
        bytes.all(()).map(|()| convert(&ask))
    }

    fn write(answer: &Answer) -> Vec<u8> {
        let mut out = Out::default();
        match answer {
            Answer::Sections(named) => {
                out.number(SECTIONS);
                out.each(named, |out, one| out.named(&one.path, &one.location));
            }
            Answer::Images(named) => {
                out.number(IMAGES);
                out.each(named, |out, one| out.named(&one.path, &one.location));
            }
            Answer::Bibliography(named) => {
                out.number(BIBLIOGRAPHY);
                out.option(named.as_ref(), |out, one| out.named(&one.path, &one.location));
            }
            Answer::Pdf(rendered) => {
                out.number(PDF);
                out.each(&rendered.anchors, |out, anchor| {
                    out.location(&anchor.location);
                    out.number(anchor.page);
                });
                out.bytes(&rendered.pdf);
            }
            // All three fields: `discover_main` reads the last, and an image by
            // URL is refused on the second.
            Answer::Failed(failed) => {
                out.number(FAILED);
                out.text(&failed.message);
                out.option(failed.url.as_deref(), Out::text);
                out.flag(failed.crashed);
            }
        }
        out.0
    }

    /// The answer that came back. **One that does not read is a crash.**
    pub fn read(answer: &[u8]) -> Answer {
        answered(answer).unwrap_or_else(|| Answer::Failed(Failed::crash()))
    }

    fn answered(bytes: &[u8]) -> Option<Answer> {
        let mut bytes = In(bytes);
        let answer = match bytes.number()? {
            SECTIONS => Answer::Sections(bytes.each(|bytes| {
                Some(SectionRef {
                    path: bytes.string()?,
                    location: bytes.location()?,
                })
            })?),
            IMAGES => Answer::Images(bytes.each(|bytes| {
                Some(ImageRef {
                    path: bytes.string()?,
                    location: bytes.location()?,
                })
            })?),
            BIBLIOGRAPHY => Answer::Bibliography(bytes.option(|bytes| {
                Some(BibliographyRef {
                    path: bytes.string()?,
                    location: bytes.location()?,
                })
            })?),
            PDF => Answer::Pdf(Rendered {
                anchors: bytes.each(|bytes| {
                    Some(Anchor {
                        location: bytes.location()?,
                        page: bytes.number()?,
                    })
                })?,
                pdf: bytes.bytes()?.to_vec(),
            }),
            FAILED => Answer::Failed(Failed {
                message: bytes.string()?,
                url: bytes.option(In::string)?,
                crashed: bytes.flag()?,
            }),
            _ => return None,
        };
        bytes.all(answer)
    }

    #[cfg(test)]
    mod tests {
        use std::path::Path;

        use super::*;

        /// A question or an answer in words, since neither compares and the
        /// engine's `Asset` and `Rendered` do not either.
        fn question(ask: &Ask<'_>) -> String {
            match ask {
                Ask::Sections { markdown } => format!("sections {markdown:?}"),
                Ask::Images { markdown, sections } => format!("images {markdown:?} {sections:?}"),
                Ask::Bibliography { markdown, sections } => {
                    format!("bibliography {markdown:?} {sections:?}")
                }
                Ask::Pdf { markdown, assets } => format!("pdf {markdown:?} {assets:?}"),
            }
        }

        fn answer(answer: &Answer) -> String {
            match answer {
                Answer::Sections(named) => format!("sections {named:?}"),
                Answer::Images(named) => format!("images {named:?}"),
                Answer::Bibliography(named) => format!("bibliography {named:?}"),
                Answer::Pdf(rendered) => format!("pdf {rendered:?}"),
                Answer::Failed(failed) => format!("failed {failed:?}"),
            }
        }

        /// One answer of each kind, a bibliography named and not, and a
        /// [`Failed`] both plain and with its `url` and `crashed` set: no browser
        /// case can show that either of those crosses.
        fn answers() -> Vec<Answer> {
            let here = Location::at(3);
            let there = Location {
                file: Some("sections/tëxt.md".to_string()),
                line: 70_000,
            };
            vec![
                Answer::Sections(vec![
                    SectionRef { path: "a.md".to_string(), location: here.clone() },
                    SectionRef { path: "b.md".to_string(), location: there.clone() },
                ]),
                Answer::Images(vec![ImageRef { path: "ü.png".to_string(), location: there.clone() }]),
                Answer::Bibliography(None),
                Answer::Bibliography(Some(BibliographyRef {
                    path: "refs.yml".to_string(),
                    location: here.clone(),
                })),
                Answer::Pdf(Rendered {
                    pdf: vec![0, 255, 37, 80],
                    anchors: vec![
                        Anchor { location: here, page: 1 },
                        Anchor { location: there, page: 300 },
                    ],
                }),
                Answer::Failed(Failed {
                    message: "line 2: no".to_string(),
                    url: None,
                    crashed: false,
                }),
                Answer::Failed(Failed {
                    message: "not fetched".to_string(),
                    url: Some("https://example.com/a.png".to_string()),
                    crashed: true,
                }),
            ]
        }

        #[test]
        fn a_question_and_an_answer_of_each_kind_survive_the_wire() {
            let markdown = "# Ünïcode\n\n\u{a0}text\n";
            let assets = [
                Asset { path: "a.md".to_string(), bytes: b"# A\n".to_vec() },
                Asset { path: "empty.png".to_string(), bytes: Vec::new() },
                Asset { path: "b.png".to_string(), bytes: vec![0, 159, 146, 150] },
            ];
            for sent in [
                Ask::Sections { markdown },
                Ask::Images { markdown, sections: &assets },
                Ask::Bibliography { markdown, sections: &assets },
                Ask::Pdf { markdown, assets: &assets },
                Ask::Pdf { markdown: "", assets: &[] },
            ] {
                assert_eq!(asked(&ask(&sent), question), Some(question(&sent)));
            }
            for sent in answers() {
                assert_eq!(answer(&read(&write(&sent))), answer(&sent));
            }
        }

        /// Cut anywhere, an answer is a crash and never a shorter answer. So is
        /// one with a byte too many, one that is no answer at all, and the answer
        /// to a question cut short.
        #[test]
        fn an_answer_cut_short_reads_as_a_crash() {
            let crash = answer(&Answer::Failed(Failed::crash()));
            for sent in answers() {
                let whole = write(&sent);
                for end in 0..whole.len() {
                    assert_eq!(answer(&read(&whole[..end])), crash, "{} at {end}", answer(&sent));
                }
                let longer = [&whole[..], &[0]].concat();
                assert_eq!(answer(&read(&longer)), crash, "{} and a byte", answer(&sent));
            }
            assert_eq!(answer(&read(&9_u32.to_le_bytes())), crash);

            let asking = ask(&Ask::Sections { markdown: "# A\n" });
            assert_eq!(answer(&read(&serve(&asking[..asking.len() - 1]))), crash);
        }

        /// The showcase, sections and images and bibliography, asked across the
        /// wire: every answer is the engine's own, and the page is its bytes.
        #[test]
        fn serving_the_showcase_answers_the_engines_own_bytes() {
            let showcase =
                Path::new(env!("CARGO_MANIFEST_DIR")).join("../tests/fixtures/samples/showcase");
            let read_in = |path: &str| Asset {
                path: path.to_string(),
                bytes: std::fs::read(showcase.join(path)).unwrap(),
            };
            let text = std::fs::read_to_string(showcase.join("showcase.md")).unwrap();
            let markdown = text.as_str();
            let both = |asking: Ask<'_>| {
                let own = in_process(&asking);
                let served = read(&serve(&ask(&asking)));
                assert!(answer(&served) == answer(&own), "{:.60}", answer(&served));
                served
            };

            let Answer::Sections(named) = both(Ask::Sections { markdown }) else {
                panic!("the showcase's sections were not answered")
            };
            let sections: Vec<Asset> = named.iter().map(|one| read_in(&one.path)).collect();
            assert!(!sections.is_empty(), "the showcase names no section");

            let Answer::Images(images) = both(Ask::Images { markdown, sections: &sections }) else {
                panic!("the showcase's images were not answered")
            };
            let Answer::Bibliography(refs) =
                both(Ask::Bibliography { markdown, sections: &sections })
            else {
                panic!("the showcase's bibliography was not answered")
            };

            let mut assets = sections;
            assets.extend(images.iter().map(|one| read_in(&one.path)));
            assets.extend(refs.iter().map(|one| read_in(&one.path)));
            let Answer::Pdf(rendered) = both(Ask::Pdf { markdown, assets: &assets }) else {
                panic!("the showcase did not compile")
            };
            assert!(rendered.pdf.starts_with(b"%PDF") && !rendered.anchors.is_empty());
        }
    }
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
