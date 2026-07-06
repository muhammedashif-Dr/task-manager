import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import DashboardStats from '../components/DashboardStats';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { Plus, Search, Filter, RefreshCw, AlertCircle, PlusCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filtering & Search states
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt-desc');

  // Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.tasks.getAll({
        status: statusFilter,
        priority: priorityFilter,
        search,
        sortBy,
      });
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when filters/search/sorting change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300); // 300ms debounce for search inputs

    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter, priorityFilter, sortBy]);

  // Quick Status Toggle (Complete / Uncomplete)
  const handleStatusToggle = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      const updated = await api.tasks.update(task._id, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
    } catch (err) {
      setError('Failed to update task status');
    }
  };

  // Create or Update task submit
  const handleFormSubmit = async (taskData) => {
    try {
      if (selectedTask) {
        // Update
        const updated = await api.tasks.update(selectedTask._id, taskData);
        setTasks(tasks.map((t) => (t._id === selectedTask._id ? updated : t)));
      } else {
        // Create
        const created = await api.tasks.create(taskData);
        setTasks([created, ...tasks]);
      }
      setIsFormOpen(false);
      setSelectedTask(null);
    } catch (err) {
      setError(err.message || 'Failed to save task');
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.tasks.delete(id);
        setTasks(tasks.filter((t) => t._id !== id));
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const handleEditTrigger = (task) => {
    setSelectedTask(task);
    setIsFormOpen(true);
  };

  const handleCreateTrigger = () => {
    setSelectedTask(null);
    setIsFormOpen(true);
  };

  return (
    <div className="main-content animate-fade-in" style={{ paddingBottom: '60px' }}>
      {/* Header and Welcome */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginBottom: '30px',
        borderBottom: '1px solid var(--border-glass)',
        paddingBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>
              Welcome back, <span className="hero-glow">{user?.username}</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Here is an overview of your active tasks and milestones.
            </p>
          </div>
          
          <button
            onClick={handleCreateTrigger}
            className="btn btn-primary"
            style={{ padding: '12px 24px', gap: '8px' }}
          >
            <Plus size={18} />
            <span>Create New Task</span>
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error"><AlertCircle size={18} />{error}</div>}

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Left Side: Stats panel */}
        <div>
          <DashboardStats tasks={tasks} />
        </div>

        {/* Right Side: Filters and Cards Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Controls Bar */}
          <div className="glass-panel" style={{
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            {/* Search Input Row */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flexGrow: 1 }}>
                <Search size={18} style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: '44px' }}
                />
              </div>

              {/* Refresh trigger */}
              <button
                onClick={fetchTasks}
                className="btn btn-secondary btn-icon"
                title="Refresh List"
              >
                <RefreshCw size={18} />
              </button>
            </div>

            {/* Select filter elements */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '12px',
            }}>
              <div>
                <label className="form-label">Status Filter</label>
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="form-label">Priority Filter</label>
                <select
                  className="form-select"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                >
                  <option value="all">All Priorities</option>
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              <div>
                <label className="form-label">Sort Order</label>
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="dueDate-asc">Due Date (Soonest)</option>
                  <option value="dueDate-desc">Due Date (Latest)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
              <LoadingSpinner size="large" />
            </div>
          ) : tasks.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px',
            }}>
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusToggle={handleStatusToggle}
                  onEdit={handleEditTrigger}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          ) : (
            <div className="glass-panel animate-fade-in" style={{
              padding: '60px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}>
              <PlusCircle size={48} color="var(--text-muted)" />
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>No Tasks Found</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '300px', margin: '0 auto' }}>
                  No matches found for your current filter parameters or search term.
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={handleCreateTrigger}
                style={{ marginTop: '8px' }}
              >
                Create a Task
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Task Creation & Edit Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedTask(null);
        }}
        onSubmit={handleFormSubmit}
        task={selectedTask}
      />
    </div>
  );
};

export default Dashboard;
