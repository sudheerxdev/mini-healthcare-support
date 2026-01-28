import SupportForm from "./components/SupportForm";

export default function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-blue-600">
                        🩺 Healthcare Support Portal
                    </h1>
                    <p className="text-gray-600 mt-2 text-sm">
                        Helping NGOs respond faster to patient needs
                    </p>
                </div>

                <SupportForm />
            </div>
        </div>
    );
}
