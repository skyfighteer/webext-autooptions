import * as esbuild from "esbuild"
import fs from 'node:fs'

const isDebug = process.env.NODE_ENV === 'development';

const result = await esbuild.build({
    bundle: true,
    minify: !isDebug,
    format: "esm",
    entryPoints: ["./src/index.mts"],
    outExtension: { '.js': '.mjs' },
    outdir: "./dist/",
    metafile: !isDebug
})

// we only care about minified size
if (!isDebug) {
    fs.writeFileSync('meta.json', JSON.stringify(result.metafile))
}