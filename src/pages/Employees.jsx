import { useState } from 'react'
import { useQuery, gql } from '@apollo/client'
import GridView from '../components/employees/GridView'
import TileView from '../components/employees/TileView'
import EmployeeDetailModal from '../components/employees/EmployeeDetailModal'

const LIST_EMPLOYEES = gql`
  query ListEmployees {
    listEmployees {
      id
      name
      age
      class
      subjects
      attendance
      email
      role
      createdAt
      updatedAt
    }
  }
`

function Employees() {
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'tile'
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const { data, loading, error, refetch } = useQuery(LIST_EMPLOYEES)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error: {error.message}
      </div>
    )
  }

  const employees = data?.listEmployees || []

  return (
    <div className="space-y-6">
      {/* Header with View Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Employees</h2>
          <p className="text-gray-600 mt-1">Manage and view all employees</p>
        </div>
        
        <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-md transition-colors duration-200 ${
              viewMode === 'grid'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span className="hidden sm:inline">Grid</span>
            </div>
          </button>
          <button
            onClick={() => setViewMode('tile')}
            className={`px-4 py-2 rounded-md transition-colors duration-200 ${
              viewMode === 'tile'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              <span className="hidden sm:inline">Tile</span>
            </div>
          </button>
        </div>
      </div>

      {/* Employee Count */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-900">{employees.length}</span> employees
        </p>
      </div>

      {/* View Content */}
      {viewMode === 'grid' ? (
        <GridView employees={employees} onEmployeeClick={setSelectedEmployee} />
      ) : (
        <TileView 
          employees={employees} 
          onEmployeeClick={setSelectedEmployee}
          onRefetch={refetch}
        />
      )}

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <EmployeeDetailModal
          employeeId={selectedEmployee.id}
          isOpen={!!selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  )
}

export default Employees


