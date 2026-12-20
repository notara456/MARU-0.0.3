# Third-party decoder notices

The local ALAC playback fallback uses `@audio/decode-aac` version 1.6.0.
Its files are distributed under GPL-2.0; the full license is in
`LICENSE-GPL-2.0.txt`. Upstream source:
https://github.com/audiojs/decode/tree/master/packages/decode-aac

The package includes the FAAD2 AAC decoder, copyright (C) 2003-2005
M. Bakker and Nero AG. The ALAC implementation in `alac.js` is based on
Apple's ALAC reference decoder, copyright (C) 2011 Apple Inc., and is
licensed under Apache-2.0; the full license is in
`LICENSE-APACHE-2.0.txt`.

The decoder processes selected audio files locally in the browser. It does
not upload audio to a server.
