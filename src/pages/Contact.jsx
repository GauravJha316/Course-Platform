function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>

      <p className="text-gray-600 mt-4 max-w-2xl">
        Have questions about our courses? Contact us and we will help you choose
        the right learning path.
      </p>

      <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-xl">
        <p className="text-gray-700">
          Email: support@coursehub.com
        </p>

        <p className="text-gray-700 mt-2">
          Phone: +91 98765 43210
        </p>
      </div>
    </div>
  );
}

export default Contact;