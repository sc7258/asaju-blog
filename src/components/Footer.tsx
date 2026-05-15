export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 py-8 dark:border-gray-800">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-6 text-sm text-gray-500">
        <p>© {new Date().getFullYear()}. asaju. All rights reserved.</p>
      </div>
    </footer>
  );
}
