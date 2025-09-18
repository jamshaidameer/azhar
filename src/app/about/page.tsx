import Link from "next/link"
import Footer from "../Component/footer"

export default function About() {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-cyan-100 to-blue-200">
      <div className="flex flex-col items-center justify-center flex-grow p-10 text-center">
        <h1 className="text-5xl font-bold text-blue-900 mb-6">About Me</h1>
        <p className="max-w-2xl text-lg text-gray-800 leading-relaxed">
          میں <strong>Jamshaid Ameer</strong> ایک frontend developer ہوں۔  
          مجھے modern, clean اور responsive websites بنانے کا شوق ہے۔  
          میرا مقصد users کو بہترین design اور smooth experience دینا ہے۔
        </p>
        <Link
          href="/"
          className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          ⬅ Back to Home
        </Link>
      </div>
      <Footer />
    </main>
  )
}
