import Link from "next/link"

export default function Page () {
    return (
        <div className="min-h-screen">
            <main>
                <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 snap-start">
                    <h1 className="font-extrabold text-5xl">CHESSING</h1>
                    <p className="font-semibold mt-4">Learn blindfold chess</p>
                    <Link href="/app" className="rounded-lg mt-8 px-6 py-3 bg-emerald-600 hover:bg-emerald-700">Try it now!</Link>
                </section>
                <section className="min-h-screen flex flex-col items-center justify-center text-left snap-start">
                    <h2 className="font-bold text-2xl">Features</h2>
                    <div className="grid grid-cols-1 gap-3.5 p-6">
                       <div className="rounded-xl max-w-xl flex flex-col gap-1.5 bg-white/20 p-6">
                            <p className="font-semibold text-xl text-center">Blind Matches</p>
                            <p>Play blindfold chess matches with different difficulties and start position to make you learn faster.</p>
                        </div>
                        <div className="rounded-xl max-w-xl flex flex-col gap-1.5 bg-white/20 p-6">
                            <p className="font-semibold text-xl text-center">Replay and Analysis</p>
                            <p>Get feedback trough the Analysis mode and rewatch your match with the Replay function.</p>
                        </div>
                        <div className="rounded-xl max-w-xl flex flex-col gap-1.5 bg-white/20 p-6">
                            <p className="font-semibold text-xl text-center">Drills</p>
                            <p>Learn Blindfold chess Skills in different drills.</p>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="border-t py-6 flex flex-col items-center justify-center text-center snap-start">
                <p>Test chessing right now here:</p>
                <Link href="/app" className="rounded-lg mt-8 px-6 py-3 bg-emerald-600 hover:bg-emerald-700">Try it!</Link>
            </footer>
        </div>
    )
}
