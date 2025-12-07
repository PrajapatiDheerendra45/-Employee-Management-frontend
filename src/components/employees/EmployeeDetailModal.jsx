import { useQuery, gql } from '@apollo/client'

const GET_EMPLOYEE_BY_ID = gql`
  query GetEmployeeById($id: ID!) {
    getEmployeeById(id: $id) {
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

function EmployeeDetailModal({ employeeId, isOpen, onClose }) {
  const { data, loading, error } = useQuery(GET_EMPLOYEE_BY_ID, {
    variables: { id: employeeId },
    skip: !isOpen,
  })

  if (!isOpen) return null

  const employee = data?.getEmployeeById

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Employee Details</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                Error: {error.message}
              </div>
            )}

            {employee && (
              <div className="space-y-6">
                {/* Avatar and Basic Info */}
                <div className="flex flex-col items-center text-center pb-6 border-b border-gray-200">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-4xl font-bold mb-4">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{employee.name}</h3>
                  <p className="text-gray-600 mb-4">{employee.email}</p>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                      {employee.class}
                    </span>
                    <span
                      className={`px-3 py-1 text-sm font-medium rounded-full ${
                        employee.role === 'admin'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {employee.role}
                    </span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm font-medium text-gray-500 mb-1 block">Age</label>
                    <p className="text-lg font-semibold text-gray-900">{employee.age} years</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm font-medium text-gray-500 mb-1 block">Attendance</label>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${
                            employee.attendance >= 90
                              ? 'bg-green-500'
                              : employee.attendance >= 75
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${employee.attendance}%` }}
                        />
                      </div>
                      <span className="text-lg font-semibold text-gray-900">{employee.attendance}%</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 md:col-span-2">
                    <label className="text-sm font-medium text-gray-500 mb-2 block">Subjects</label>
                    <div className="flex flex-wrap gap-2">
                      {employee.subjects && employee.subjects.length > 0 ? (
                        employee.subjects.map((subject, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full"
                          >
                            {subject}
                          </span>
                        ))
                      ) : (
                        <span className="text-gray-500">No subjects assigned</span>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm font-medium text-gray-500 mb-1 block">Created At</label>
                    <p className="text-sm text-gray-900">{formatDate(employee.createdAt)}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm font-medium text-gray-500 mb-1 block">Last Updated</label>
                    <p className="text-sm text-gray-900">{formatDate(employee.updatedAt)}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                  <button
                    onClick={onClose}
                    className="btn-secondary"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      // Navigate back to tile view
                      onClose()
                    }}
                    className="btn-primary"
                  >
                    Back to List
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDetailModal


