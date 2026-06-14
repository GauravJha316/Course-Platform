import { Link } from "react-router-dom";

function Hero() {
  const courses = [
    {
      id: 1,
      title: "Java Full Course",
      subtitle: "Beginner to Advanced",
      price: 999,
    },
    {
      id: 2,
      title: "Python Masterclass",
      subtitle: "Projects included",
      price: 799,
    },
    {
      id: 3,
      title: "DSA Interview Prep",
      subtitle: "Coding interviews",
      price: 1499,
    },
  ];

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-blue-600 font-semibold mb-4">
            Learn coding the practical way
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Build your career with online programming courses
          </h1>

          <p className="text-gray-600 text-lg mt-6 max-w-xl">
            Learn Java, Python, DSA, Frontend and Backend development with
            beginner-friendly courses, projects and interview-focused content.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/courses"
              className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold text-center hover:bg-blue-700"
            >
              Explore Courses
            </Link>

            <Link
              to="/about"
              className="border border-gray-300 text-gray-800 px-7 py-3 rounded-lg font-semibold text-center hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6">
          <div className="bg-blue-600 text-white p-6 rounded-2xl">
            <h2 className="text-2xl font-bold">Popular Learning Paths</h2>
            <p className="text-blue-100 mt-2">
              Start from basics and become job-ready.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="p-4 border border-gray-100 rounded-xl flex justify-between items-center hover:shadow-md transition"
              >
                <div>
                  <h3 className="font-bold text-gray-900">{course.title}</h3>
                  <p className="text-gray-500 text-sm">{course.subtitle}</p>
                </div>

                <span className="text-blue-600 font-bold">
                  ₹{course.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;