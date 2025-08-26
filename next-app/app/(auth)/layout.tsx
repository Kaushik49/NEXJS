export default function SignInLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="h-screen flex justify-center flex-col">
            20 % off for 3 days
            {children}
        </div>
    );
}