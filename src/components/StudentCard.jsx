
function StudentCard({ name, age, department }) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2">Age: {age}</p>
      <p>Department: {department}</p>
    </div>
  )
}
export default StudentCard
