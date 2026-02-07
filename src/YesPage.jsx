import bear from "./assets/bear2.gif";

export default function YesPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-pink-100">
            <img src={bear} alt="Cute bear" className="mb-6 w-40" />

            <h1 className="text-4xl font-bold text-pink-700">
                Yay!! 💕💕💕
            </h1>
        </div>
    );
}
