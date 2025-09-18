export default function Footer() {
  return (
    <footer className="w-full py-6 bg-black/80 text-gray-300 text-center mt-10">
      <p className="text-sm">
        © {new Date().getFullYear()} Jamshaid Ameer. All rights reserved.
      </p>
      <p className="text-xs mt-1">Built with ❤️ using Next.js & Tailwind CSS</p>
    </footer>
  )
}
