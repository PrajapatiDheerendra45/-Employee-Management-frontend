import { useMutation, gql } from '@apollo/client'
import { useState } from 'react'

const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`

function TileView({ employees, onEmployeeClick, onRefetch }) {
  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE)
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (e, employeeId) => {
    e.stopPropagation()
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return
    }

    setDeletingId(employeeId)
    try {
      await deleteEmployee({ variables: { id: employeeId } })
      onRefetch()
    } catch (error) {
      alert('Error deleting employee: ' + error.message)
    } finally {
      setDeletingId(null)
    }
  }

  const handleFlag = (e, employee) => {
    e.stopPropagation()
    alert(`Flagged employee: ${employee.name}`)
  }

  const handleEdit = (e, employee) => {
    e.stopPropagation()
    onEmployeeClick(employee)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {employees.map((employee) => (
        <div
          key={employee.id}
          className="card cursor-pointer hover:scale-105 transition-transform duration-200"
          onClick={() => onEmployeeClick(employee)}
        >
          {/* Employee Avatar */}
          <div className="flex items-center justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold">
              {employee.name.charAt(0).toUpperCase()}
            </div>
          </div>

          {/* Employee Info */}
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{employee.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{employee.email}</p>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                {employee.class}
              </span>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${
                  employee.role === 'admin'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {employee.role}
              </span>
            </div>
            <div className="mt-3">
              <div className="text-sm text-gray-600 mb-1">Attendance</div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      employee.attendance >= 90
                        ? 'bg-green-500'
                        : employee.attendance >= 75
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${employee.attendance}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-900">{employee.attendance}%</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-2 pt-4 border-t border-gray-200">
            <button
              onClick={(e) => handleEdit(e, employee)}
              className="flex-1 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
            >
              Edit
            </button>
            <button
              onClick={(e) => handleFlag(e, employee)}
              className="px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium rounded-lg transition-colors duration-200"
              title="Flag"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
              </svg>
            </button>
            <button
              onClick={(e) => handleDelete(e, employee.id)}
              disabled={deletingId === employee.id}
              className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 disabled:opacity-50"
              title="Delete"
            >
              {deletingId === employee.id ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      ))}

      {employees.length === 0 && (
        <div className="col-span-full text-center py-12">
          <p className="text-gray-500">No employees found</p>
        </div>
      )}
    </div>
  )
}

export default TileView


