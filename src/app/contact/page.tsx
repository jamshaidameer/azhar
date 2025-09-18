import Link from "next/link"
import Footer from "../Component/footer"

export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-green-100 to-green-300">
      <div className="flex flex-col items-center justify-center flex-grow p-10 text-center">
        <h1 className="text-5xl font-bold text-green-900 mb-6">Contact Me</h1>
        <p className="max-w-xl text-lg text-gray-800 leading-relaxed">
          اگر آپ مجھ سے رابطہ کرنا چاہتے ہیں تو یہ میرے contact details ہیں:
        </p>
        <div className="mt-6 space-y-2">
          <p className="text-lg font-semibold">📧 Email: jamshaidameer@gmail.com.com</p>
          <p className="text-lg font-semibold">📱 Phone: +92-3247739442</p>
        </div>
        <Link
          href="/"
          className="mt-8 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          ⬅ Back to Home
        </Link>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  )
}
