import * as esbuild from "esbuild";

const ctx = await esbuild.context({
    entryPoints: ["./src/options.ts", "./src/script.ts", "./src/background.ts"],
    bundle: true,
    minify: false,
    format: "iife",
    outdir: "./dist"
})

if (process.argv.includes("--production")) {
    await ctx.rebuild();
    await ctx.dispose();
} else {
    await ctx.watch();
}