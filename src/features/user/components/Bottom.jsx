import React from 'react'
const payments = [
  {
    title: "Tuition (Sem 1)",
    total: 50000,
    paid: 40000,
    due: 10000,
  },
  {
    title: "Lab Fees",
    total: 90000,
    paid: 80000,
    due: 10000,
  },
  {
    title: "Library Fund",
    total: 75000,
    paid: 50000,
    due: 25000,
  },
  {
    title: "Sports Fees",
    total: 85000,
    paid: 50000,
    due: 35000,
  },
];

const Bottom = () => {
  return (
   <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Payment Detail Cards
            </h2>

            <table className="w-full text-left">
              <thead className="border-b">
                <tr>
                  <th>Fee Detail</th>
                  <th>Total Amount</th>
                  <th>Paid</th>
                  <th>Due</th>
                  <th>Status</th>
                  {/* <th>Action</th> */}
                </tr>
              </thead>

              <tbody>
                {payments.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-4">{item.title}</td>
                    <td>{item.total}</td>
                    <td>{item.paid}</td>

                    <td>
                      <span className="bg-yellow-100 px-3 py-1 rounded">
                        {item.due}
                      </span>
                    </td>

                    <td>
                      <span className="bg-orange-200 px-3 py-1 rounded-full text-sm">
                        Partial
                      </span>
                    </td>

                    {/* <td>
                      <button className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition">
                        View/Pay Due
                      </button>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
  )
}

export default Bottom
