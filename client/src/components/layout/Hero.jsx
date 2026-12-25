
import UploadButton from "../pdf/UploadButton";

function Hero() {
    return (
        <section className="w-full max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-400">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                AI Powered PDF Assistant
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                PDF AI <span className="text-blue-500">Analyzer</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-gray-400 sm:text-lg">
                Upload your PDF, ask questions and get intelligent
                answers directly from your documents.
            </p>

            <UploadButton />
        </section>
    );
}

export default Hero;