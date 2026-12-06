import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/complaints';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [complaints, setComplaints] = useState([]);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    description: '',
    category: 'Water',
    priority: 'Low',
    location: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchComplaints();
    }
  }, [activeTab]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(API_URL);
      setComplaints(res.data);
    } catch (err) {
      showToast('Failed to fetch', 'error');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      showToast('Added!');
      setFormData({
        name: '',
        title: '',
        description: '',
        category: 'Water',
        priority: 'Low',
        location: '',
        date: new Date().toISOString().split('T')[0]
      });
      setActiveTab('dashboard');
    } catch (err) {
      showToast('Error', 'error');
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(API_URL + '/' + id + '/status', { status: newStatus });
      showToast('Updated');
      fetchComplaints();
    } catch (err) {
      showToast('Error', 'error');
    }
  };

  // Soft delete logic with custom confirmation & popup notification
  const deleteComplaint = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the complaint raised by ${name}?`)) return;
    try {
      // Send soft-delete request to backend
      await axios.delete(API_URL + '/' + id);
      
      // Exact alert popup requested by the user
      alert(`The ${name} data is deleted!`);
      
      showToast('Deleted');
      fetchComplaints();
    } catch (err) {
      showToast('Error', 'error');
    }
  };

  const getBadge = (p) => {
    const colors = {
      'High': 'bg-red-100 text-red-800',
      'Medium': 'bg-orange-100 text-orange-800',
      'Low': 'bg-green-100 text-green-800'
    };
    return 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full ' + (colors[p] || 'bg-gray-100 text-gray-800');
  };

  // Hide soft-deleted complaints from displaying on your dashboard UI
  const activeComplaints = complaints.filter(c => c.status !== 'Deleted');

  return (
    <>
      <nav className='bg-white shadow-sm border-b'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='flex justify-between h-16'>
            <div className='flex items-center'>
              <span className='text-xl font-bold text-indigo-600'>ResolveIt</span>
            </div>
            <div className='flex items-center space-x-4'>
              <button 
                onClick={() => setActiveTab('dashboard')} 
                className={'px-3 py-2 rounded-md text-sm ' + (activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500')}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setActiveTab('form')} 
                className={'px-3 py-2 rounded-md text-sm ' + (activeTab === 'form' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500')}
              >
                New Complaint
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className='max-w-7xl mx-auto px-4 py-8'>
        {activeTab === 'dashboard' && (
          <div>
            <div className='flex justify-between mb-6'>
              <h1 className='text-2xl font-semibold'>Complaints</h1>
              <button onClick={() => setActiveTab('form')} className='bg-indigo-600 text-white px-4 py-2 rounded-md text-sm'>
                + Raise Ticket
              </button>
            </div>
            <div className='bg-white shadow rounded-lg border table-scroll overflow-x-auto'>
              <table className='min-w-full divide-y'>
                <thead className='bg-gray-50'>
                  <tr>
                    <th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>User</th>
                    <th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Issue</th>
                    <th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Priority</th>
                    <th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Status</th>
                    <th className='px-6 py-3 text-right text-xs text-gray-500 uppercase'>Actions</th>
                  </tr>
                </thead>
                <tbody className='divide-y'>
                  {activeComplaints.length === 0 ? (
                    <tr>
                      <td colSpan='5' className='px-6 py-8 text-center text-gray-500'>No complaints.</td>
                    </tr>
                  ) : (
                    activeComplaints.map(c => (
                      <tr key={c._id}>
                        <td className='px-6 py-4 font-medium text-sm'>{c.name}</td>
                        <td className='px-6 py-4 text-sm'>
                          <div>{c.title}</div>
                          <div className='text-gray-500'>{c.category}</div>
                        </td>
                        <td className='px-6 py-4'>
                          <span className={getBadge(c.priority)}>{c.priority}</span>
                        </td>
                        <td className='px-6 py-4'>
                          <select 
                            value={c.status} 
                            onChange={(e) => updateStatus(c._id, e.target.value)} 
                            className='text-sm border-gray-300 rounded'
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                        </td>
                        <td className='px-6 py-4 text-right'>
                          <button 
                            onClick={() => deleteComplaint(c._id, c.name)} 
                            className='text-red-600 text-sm hover:underline font-medium'
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'form' && (
          <div className='max-w-2xl mx-auto bg-white shadow rounded-lg border p-6'>
            <h2 className='text-2xl font-semibold mb-6'>Submit a Complaint</h2>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm'>Name</label>
                  <input 
                    type='text' 
                    name='name' 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                    className='mt-1 block w-full border rounded-md py-2 px-3' 
                  />
                </div>
                <div>
                  <label className='block text-sm'>Location</label>
                  <input 
                    type='text' 
                    name='location' 
                    value={formData.location} 
                    onChange={handleInputChange} 
                    className='mt-1 block w-full border rounded-md py-2 px-3' 
                  />
                </div>
              </div>
              <div>
                <label className='block text-sm'>Title</label>
                <input 
                  type='text' 
                  name='title' 
                  value={formData.title} 
                  onChange={handleInputChange} 
                  required 
                  className='mt-1 block w-full border rounded-md py-2 px-3' 
                />
              </div>
              <div className='grid grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm'>Category</label>
                  <select 
                    name='category' 
                    value={formData.category} 
                    onChange={handleInputChange} 
                    className='mt-1 block w-full border rounded-md py-2 px-3'
                  >
                    <option>Water</option>
                    <option>Electricity</option>
                    <option>Internet</option>
                    <option>Infrastructure</option>
                    <option>Canteen</option>
                  </select>
                </div>
                <div>
                  <label className='block text-sm'>Priority</label>
                  <select 
                    name='priority' 
                    value={formData.priority} 
                    onChange={handleInputChange} 
                    className='mt-1 block w-full border rounded-md py-2 px-3'
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>
              <div className='flex justify-end space-x-3'>
                <button 
                  type='button' 
                  onClick={() => setActiveTab('dashboard')} 
                  className='border rounded-md py-2 px-4 text-sm'
                >
                  Cancel
                </button>
                <button 
                  type='submit' 
                  className='bg-indigo-600 text-white rounded-md py-2 px-4 text-sm'
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {toast && (
        <div className='fixed bottom-5 right-5 z-50'>
          <div className={'text-white px-4 py-3 rounded shadow-lg text-sm ' + (toast.type === 'success' ? 'bg-green-600' : 'bg-red-600')}>
            {toast.message}
          </div>
        </div>
      )}
    </>
  );
}