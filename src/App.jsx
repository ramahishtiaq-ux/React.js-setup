import StudentCard from './components/studentcard'
function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">
        Students List
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StudentCard
          name="Umar Ahmad"
          age={22}
          department="Computer Science"
        />
        <StudentCard
          name="Ali Ahmed"
          age={23}
          department="Software Engineering"
        />
        <StudentCard
          name="Ahmed Khan"
          age={21}
          department="Artificial Intelligence"
        />
      </div>
    </main>
  )
}
export default App
