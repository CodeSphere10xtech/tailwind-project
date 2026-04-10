function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-heading text-primary">
          MyApp
        </div>

        <nav className="hidden md:flex items-center gap-6 font-sans text-gray-700">
          <a href="#" className="hover:text-primary">Home</a>
          <a href="#" className="hover:text-primary">About</a>
          <a href="#" className="hover:text-primary">Contact</a>

          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-800">
            Login
          </button>
        </nav>

        <div className="md:hidden">
          <button className="text-2xl">☰</button>
        </div>
      </div>
    </header>
  )
}

function Stepper() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex items-center">

        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500">
            1
          </div>
          <span className="text-sm mt-2 text-gray-500">Step 1</span>
        </div>

        <div className="h-[2px] flex-1 bg-primary"></div>

        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white">
            2
          </div>
          <span className="text-sm mt-2 text-primary font-medium">Step 2</span>
        </div>

        <div className="h-[2px] flex-1 bg-gray-300"></div>

        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500">
            3
          </div>
          <span className="text-sm mt-2 text-gray-500">Step 3</span>
        </div>

        <div className="h-[2px] flex-1 bg-gray-300"></div>

        <div className="flex flex-col items-center">
          <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500">
            4
          </div>
          <span className="text-sm mt-2 text-gray-500">Step 4</span>
        </div>

      </div>
    </div>
  )
}

function FormSection() {
  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">First Name</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Last Name</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Email</label>
          <input type="email" className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Phone</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">City</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Country</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

      </div>
    </div>
  )
}

function TwoColumnForm() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Address Line 1</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Address Line 2</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">State</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

        <div className="flex flex-col">
          <label className="text-sm mb-1 text-gray-600">Zip Code</label>
          <input className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary" />
        </div>

      </div>
    </div>
  )
}

function ButtonSection() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-end gap-4">

        <button className="w-full md:w-auto border border-gray-300 px-6 py-2 rounded-lg text-gray-700 hover:bg-gray-100">
          Cancel
        </button>

        <button className="w-full md:w-auto bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-800">
          Save
        </button>

      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
      <Header />
      <Stepper />
      <FormSection />
      <TwoColumnForm />
      <ButtonSection />
    </div>
  )
}