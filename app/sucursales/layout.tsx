import Header from "@/components/ui/Header";
import ToastNotification from "@/components/ui/ToastNotification";

export default async function layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <div className="min-h-screen flex flex-col">
                {/* <header className="bg-green-800">
                    <Header />
                </header> */}

                <main className="flex-1 p-5">
                    {children}
                </main>

                <footer className="bg-black">
                    
                </footer>
            </div>
            {/* <ToastNotification /> */}
        </>
    )
}