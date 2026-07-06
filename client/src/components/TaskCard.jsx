import React from 'react';
import { Calendar, Trash2, Edit2, CheckCircle, Circle, ArrowRight } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onStatusToggle }) => {
  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'badge badge-high';
      case 'low':
        return 'badge badge-low';
      case 'medium':
      default:
        return 'badge badge-medium';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed':
        return { textDecoration: 'line-through', color: 'var(--text-muted)' };
      case 'in-progress':
        return { color: 'var(--primary)', fontWeight: 500 };
      case 'pending':
      default:
        return {};
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = () => {
    if (!task.dueDate || task.status === 'completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    return due < today;
  };

  return (
    <div className="glass-card" style={{
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '16px',
      opacity: task.status === 'completed' ? 0.75 : 1,
    }}>
      {/* Top Header */}
      <div>
        <div style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '10px',
          gap: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <button
              onClick={() => onStatusToggle(task)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: task.status === 'completed' ? 'var(--success)' : 'var(--text-muted)',
                display: 'flex',
                paddingTop: '2px',
                transition: 'color var(--transition-fast)',
              }}
            >
              {task.status === 'completed' ? <CheckCircle size={20} /> : <Circle size={20} />}
            </button>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              lineHeight: '1.4',
              ...getStatusStyle(task.status),
            }}>
              {task.title}
            </h3>
          </div>
          <span className={getPriorityBadgeClass(task.priority)}>
            {task.priority}
          </span>
        </div>

        {/* Description */}
        {task.description && (
          <p style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.5',
            marginLeft: '30px',
            marginBottom: '12px',
            whiteSpace: 'pre-wrap',
          }}>
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            marginLeft: '30px',
            marginBottom: '12px',
          }}>
            {task.tags.map((tag, idx) => (
              <span key={idx} style={{
                fontSize: '0.75rem',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-secondary)',
                padding: '2px 8px',
                borderRadius: '4px',
                border: '1px solid var(--border-glass)',
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '12px',
        marginLeft: '30px',
      }}>
        {/* Due Date info */}
        {task.dueDate ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            color: isOverdue() ? 'var(--danger)' : 'var(--text-secondary)',
            fontWeight: isOverdue() ? 600 : 400,
          }}>
            <Calendar size={14} />
            <span>{formatDate(task.dueDate)}</span>
            {isOverdue() && (
              <span style={{
                background: 'rgba(239, 68, 68, 0.1)',
                padding: '1px 6px',
                borderRadius: '4px',
                fontSize: '0.7rem',
              }}>
                Overdue
              </span>
            )}
          </div>
        ) : (
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No due date</span>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => onEdit(task)}
            className="btn btn-secondary btn-icon"
            style={{ padding: '6px' }}
            title="Edit Task"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="btn btn-danger btn-icon"
            style={{ padding: '6px' }}
            title="Delete Task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
