import { categories } from "../data/Categories";

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold">Course Categories</p>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
          Choose what you want to learn
        </h2>

        <p className="text-gray-600 mt-4">
          Start with any course category and build your skills step by step.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-lg">
              {category.icon}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mt-5">
              {category.title}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {category.description}
            </p>

            <button className="text-blue-600 font-semibold mt-5 hover:underline">
              Explore
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;