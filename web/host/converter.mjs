/*
  The instance that converts — `ltr-001` Phase 5.

  **It is a second instance of the session's own module, and it holds no
  project.** The module is built with `panic = "abort"`, so a document that
  crashes the converter ends the instance it ran in: nothing on the stack is
  unwound, and nothing says what the next answer would be worth. Here that
  costs this instance and no more. The session, with every file, the typed text
  and the counters, is in the other one, which never runs the engine.

  `worker.mjs` puts what [`converter`] answers on the worker's global object,
  where the module's own import, `converter.ask`, looks for it.
*/

/**
 * An instance of its own from the compiled module.
 *
 * **Every import is a function that throws.** The glue in `pkg/` binds its
 * imports to the one instance it holds, which is the session's, and a converter
 * asks for nothing outside itself: a question goes in and an answer comes out.
 */
function start(module) {
  const imports = {}
  for (const { module: from, name } of WebAssembly.Module.imports(module)) {
    imports[from] ??= {}
    imports[from][name] = () => {
      throw new Error(`the converter asked for ${name}`)
    }
  }
  return new WebAssembly.Instance(module, imports).exports
}

/*
  **`memory.buffer` is read here, each time, and never kept.** A conversion
  grows the memory, which detaches the buffer it had: a view made before the
  call is empty after it.
*/

/** `length` bytes of an instance's memory, as they are now. */
function bytes(wasm, at, length) {
  return new Uint8Array(wasm.memory.buffer, at, length)
}

/** The bytes an export answered with: it gives the address of an address and a length. */
function answered(wasm, pair) {
  const [at, length] = new Uint32Array(wasm.memory.buffer, pair, 2)
  return bytes(wasm, at, length)
}

/**
 * What an instance's panic hook kept, or nothing.
 *
 * A stack overflow is not a panic and leaves no text, and asking an instance
 * that overflowed may throw again: the trap's own words are then all there is.
 */
function said(wasm) {
  try {
    return new TextDecoder().decode(answered(wasm, wasm.converter_said()))
  } catch {
    return ''
  }
}

/** The converter the module's `ask` import reaches: one question, one answer. */
export function converter(module) {
  /** Made by the first question, and by the next one after a crash. */
  let live = null

  /**
   * **When anything throws, the instance is dropped before anything else
   * happens**, making it included. The developer gets the panic's text in the
   * console; the session gets the throw, which it reads as a crash and says in
   * the author's words.
   */
  function ask(question) {
    let wasm = null
    try {
      wasm = live ??= start(module)
      const room = wasm.converter_room(question.length)
      bytes(wasm, room, question.length).set(question)
      const pair = wasm.converter_answer()
      // A copy, since the next question writes over the original.
      return answered(wasm, pair).slice()
    } catch (problem) {
      live = null
      const text = wasm === null ? '' : said(wasm)
      console.error(`the converter crashed: ${problem}${text === '' ? '' : `\n${text}`}`)
      throw problem
    }
  }

  return { ask }
}
