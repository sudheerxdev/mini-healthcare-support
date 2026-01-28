import { useState } from "react";

export default function SupportForm() {
    const [result, setResult] = useState(null);

    const analyzeRequest = (category, message) => {
        let priority = "Low";

        if (
            category === "Medical Help" ||
            message.toLowerCase().includes("urgent") ||
            message.toLowerCase().includes("emergency")
        ) {
            priority = "High";
        } else if (category === "Appointment" || category === "Medicine") {
            priority = "Medium";
        }

        return {
            summary: `${category} request received`,
            priority,
        };
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const category = form.category.value;
        const message = form.message.value;

        const analysis = analyzeRequest(category, message);
        setResult(analysis);

        form.reset();
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <select
                    name="category"
                    required
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="">Select Issue Category</option>
                    <option>Medical Help</option>
                    <option>Appointment</option>
                    <option>Medicine</option>
                    <option>Financial Aid</option>
                    <option>General Query</option>
                </select>

                <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Describe your issue"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition"
                >
                    Submit Request
                </button>
            </form>

            {result && (
                <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
                    <p className="text-green-700 font-semibold">
                        ✅ Request Submitted Successfully
                    </p>
                    <p className="text-sm mt-1 text-gray-700">
                        <strong>Issue Summary:</strong> {result.summary}
                    </p>
                    <p className="text-sm text-gray-700">
                        <strong>Priority Level:</strong> {result.priority}
                    </p>
                </div>
            )}
        </>
    );
}
