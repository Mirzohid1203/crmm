import React, { useState, useEffect } from 'react';
import {
  Home, Users, Target, CheckSquare, Search, Plus, Edit, Trash2,
  Save, X, Moon, Sun, BarChart3, Phone, Mail, Building, Calendar,
  DollarSign, User, Filter, Download, Bell, LogOut, Settings,
  ChevronRight, Check, AlertCircle, Eye, TrendingUp, Clock,
  ArrowLeft, FileText, MessageSquare, Upload, Tag, MapPin, Globe,
  MoreVertical, Star, Heart, DownloadCloud, Share2, Copy,
  ExternalLink, HelpCircle, Shield, Zap, PieChart, Activity
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  // ========== STATE'LAR ==========
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('light');

  // Ma'lumotlar
  const [customers, setCustomers] = useState([
    { id: '1', name: 'Ali Valiyev', email: 'ali@example.com', phone: '+998901234567', company: 'TechCorp', status: 'active', createdAt: '2024-01-15' },
    { id: '2', name: 'Sarvar Hakimov', email: 'sarvar@example.com', phone: '+998902345678', company: 'SoftLine', status: 'lead', createdAt: '2024-01-20' },
    { id: '3', name: 'Dilshod Rajabov', email: 'dilshod@example.com', phone: '+998903456789', company: 'DigitalX', status: 'active', createdAt: '2024-01-25' }
  ]);

  const [leads, setLeads] = useState([
    { id: '1', title: 'Korporativ CRM tizimi', value: 15000, status: 'new', customerId: '1', createdAt: '2024-01-28' },
    { id: '2', title: 'Veb-sayt yangilash', value: 8000, status: 'contacted', customerId: '2', createdAt: '2024-01-27' }
  ]);

  const [tasks, setTasks] = useState([
    { id: '1', title: 'Ali bilan uchrashuv', description: 'CRM demo ko\'rsatish', priority: 'high', status: 'todo', dueDate: '2024-02-01' },
    { id: '2', title: 'Taklif tayyorlash', description: 'SoftLine uchun taklif', priority: 'medium', status: 'todo', dueDate: '2024-02-03' },
    { id: '3', title: 'Telefon qo\'ng\'iroq', description: 'Mijoz bilan bog\'lanish', priority: 'low', status: 'done', dueDate: '2024-01-30' }
  ]);

  // Form state'lar
  const [customerForm, setCustomerForm] = useState({ name: '', email: '', phone: '', company: '', status: 'lead' });
  const [leadForm, setLeadForm] = useState({ title: '', value: '', status: 'new', customerId: '' });
  const [taskForm, setTaskForm] = useState({ title: '', description: '', priority: 'medium', status: 'todo', dueDate: '' });

  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(false);

  // ========== USE EFFECT ==========
  useEffect(() => {
    const savedTheme = localStorage.getItem('crm_theme') || 'light';
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // ========== THEME FUNCTIONS ==========
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem('crm_theme', newTheme);
    toast.success(`Tema ${newTheme === 'light' ? 'yorqin' : 'qorong\'i'} rejimga o'zgartirildi`);
  };

  // ========== CUSTOMER FUNCTIONS ==========
  const handleCustomerSubmit = (e) => {
    e.preventDefault();

    if (!customerForm.name || !customerForm.email || !customerForm.phone) {
      toast.error('Iltimos, barcha majburiy maydonlarni to\'ldiring');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (editingId) {
        const updated = customers.map(c =>
          c.id === editingId ? { ...customerForm, id: editingId, createdAt: c.createdAt } : c
        );
        setCustomers(updated);
        setEditingId(null);
        toast.success('Mijoz muvaffaqiyatli yangilandi');
      } else {
        const newCustomer = {
          ...customerForm,
          id: Date.now().toString(),
          createdAt: new Date().toISOString().split('T')[0]
        };
        setCustomers([newCustomer, ...customers]);
        toast.success('Yangi mijoz qo\'shildi');
      }

      setCustomerForm({ name: '', email: '', phone: '', company: '', status: 'lead' });
      setLoading(false);
    }, 500);
  };

  const handleCustomerDelete = (id) => {
    if (window.confirm('Rostan ham o\'chirmoqchimisiz?')) {
      setCustomers(customers.filter(c => c.id !== id));
      toast.success('Mijoz o\'chirildi');
    }
  };

  const handleCustomerEdit = (customer) => {
    setCustomerForm(customer);
    setEditingId(customer.id);
    setActiveTab('customers');
    toast('Mijozni tahrirlash rejimi', { icon: '✏️' });
  };

  // ========== LEAD FUNCTIONS ==========
  const handleLeadSubmit = (e) => {
    e.preventDefault();

    if (!leadForm.title || !leadForm.value) {
      toast.error('Lid nomi va qiymatini kiriting');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const newLead = {
        ...leadForm,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        value: parseFloat(leadForm.value) || 0
      };

      setLeads([newLead, ...leads]);
      setLeadForm({ title: '', value: '', status: 'new', customerId: '' });
      toast.success('Yangi lid qo\'shildi');
      setLoading(false);
    }, 500);
  };

  // ========== TASK FUNCTIONS ==========
  const handleTaskSubmit = (e) => {
    e.preventDefault();

    if (!taskForm.title) {
      toast.error('Vazifa nomini kiriting');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const newTask = {
        ...taskForm,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0]
      };

      setTasks([newTask, ...tasks]);
      setTaskForm({ title: '', description: '', priority: 'medium', status: 'todo', dueDate: '' });
      toast.success('Yangi vazifa qo\'shildi');
      setLoading(false);
    }, 500);
  };

  const handleTaskToggle = (id) => {
    const task = tasks.find(t => t.id === id);
    const updated = tasks.map(t =>
      t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t
    );
    setTasks(updated);

    if (task?.status !== 'done') {
      toast.success('Vazifa tugallandi! 🎉');
    }
  };

  // ========== STATISTICS ==========
  const stats = {
    totalCustomers: customers.length,
    totalLeads: leads.length,
    activeLeads: leads.filter(l => l.status === 'new' || l.status === 'contacted').length,
    totalTasks: tasks.length,
    pendingTasks: tasks.filter(t => t.status !== 'done').length,
    revenue: leads.filter(l => l.status === 'won').reduce((sum, lead) => sum + (lead.value || 0), 0)
  };

  // ========== FILTERS ==========
  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.company?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ========== RENDER FUNCTIONS ==========
  const renderDashboard = () => (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2><Home size={24} /> Dashboard</h2>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => toast('Kalendar ochiladi')}>
            <Calendar size={20} />
          </button>
          <button className="icon-btn" onClick={() => setActiveTab('customers')}>
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} className="text-blue" />
          </div>
          <div className="stat-content">
            <h3>Mijozlar</h3>
            <p className="stat-number">{stats.totalCustomers}</p>
            <span className="stat-trend positive">+2 oxirgi hafta</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Target size={24} className="text-green" />
          </div>
          <div className="stat-content">
            <h3>Faol Lidlar</h3>
            <p className="stat-number">{stats.activeLeads}</p>
            <span className="stat-trend positive">+{stats.totalLeads} jami</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <CheckSquare size={24} className="text-purple" />
          </div>
          <div className="stat-content">
            <h3>Vazifalar</h3>
            <p className="stat-number">{stats.pendingTasks}/{stats.totalTasks}</p>
            <span className="stat-trend warning">{Math.round((stats.pendingTasks / stats.totalTasks) * 100)}% bajarilmagan</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <DollarSign size={24} className="text-yellow" />
          </div>
          <div className="stat-content">
            <h3>Daromad</h3>
            <p className="stat-number">${stats.revenue.toLocaleString()}</p>
            <span className="stat-trend positive">+12% o'tgan oydan</span>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <div className="section-header">
          <h3><Users size={20} /> Oxirgi Mijozlar</h3>
          <button className="text-btn" onClick={() => setActiveTab('customers')}>
            Barchasini ko'rish <ChevronRight size={16} />
          </button>
        </div>

        <div className="card-list">
          {customers.slice(0, 3).map(customer => (
            <div key={customer.id} className="card">
              <div className="card-header">
                <div className="customer-avatar">
                  <User size={20} />
                </div>
                <div className="customer-info">
                  <h4>{customer.name}</h4>
                  <p>{customer.email}</p>
                </div>
                <span className={`status-badge ${customer.status}`}>
                  {customer.status}
                </span>
              </div>

              <div className="card-content">
                <div className="contact-info">
                  <span><Phone size={14} /> {customer.phone}</span>
                  {customer.company && (
                    <span><Building size={14} /> {customer.company}</span>
                  )}
                </div>
              </div>

              <div className="card-actions">
                <button onClick={() => handleCustomerEdit(customer)}>
                  <Edit size={16} /> Tahrirlash
                </button>
                <button className="delete" onClick={() => handleCustomerDelete(customer.id)}>
                  <Trash2 size={16} /> O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tasks-section">
        <div className="section-header">
          <h3><CheckSquare size={20} /> Kutilayotgan Vazifalar</h3>
          <button className="text-btn" onClick={() => setActiveTab('tasks')}>
            Barchasini ko'rish <ChevronRight size={16} />
          </button>
        </div>

        <div className="tasks-list">
          {tasks.filter(t => t.status !== 'done').slice(0, 3).map(task => (
            <div key={task.id} className="task-item">
              <div className="task-checkbox">
                <input
                  type="checkbox"
                  checked={task.status === 'done'}
                  onChange={() => handleTaskToggle(task.id)}
                />
              </div>
              <div className="task-content">
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <div className="task-meta">
                  <span className={`priority-badge ${task.priority}`}>
                    {task.priority}
                  </span>
                  {task.dueDate && (
                    <span className="due-date">
                      <Calendar size={12} /> {task.dueDate}
                    </span>
                  )}
                </div>
              </div>
              <button className="task-action" onClick={() => handleTaskToggle(task.id)}>
                <Check size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCustomers = () => (
    <div className="customers">
      <div className="page-header">
        <div>
          <h2><Users size={24} /> Mijozlar ({customers.length})</h2>
          <p>Barcha mijozlaringizni boshqaring va kuzatib boring</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => toast('Eksport boshlandi')}>
            <Download size={16} /> Eksport
          </button>
          <button className="btn-primary" onClick={() => setActiveTab('customers')}>
            <Plus size={16} /> Yangi mijoz
          </button>
        </div>
      </div>

      <div className="filters-card">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Mijoz qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-btn" onClick={() => setSearchTerm('')}>
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleCustomerSubmit} className="form-card">
        <h3>
          {editingId ? <Edit size={20} /> : <Plus size={20} />}
          {editingId ? 'Mijozni Tahrirlash' : 'Yangi Mijoz Qo\'shish'}
        </h3>

        <div className="form-grid">
          <div className="form-group">
            <label><User size={16} /> Ism *</label>
            <input
              type="text"
              placeholder="John Doe"
              value={customerForm.name}
              onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Mail size={16} /> Email *</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={customerForm.email}
              onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Phone size={16} /> Telefon *</label>
            <input
              type="tel"
              placeholder="+998901234567"
              value={customerForm.phone}
              onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Building size={16} /> Kompaniya</label>
            <input
              type="text"
              placeholder="Acme Inc"
              value={customerForm.company}
              onChange={(e) => setCustomerForm({ ...customerForm, company: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label><Tag size={16} /> Holat</label>
            <select
              value={customerForm.status}
              onChange={(e) => setCustomerForm({ ...customerForm, status: e.target.value })}
            >
              <option value="lead">Lead</option>
              <option value="active">Faol</option>
              <option value="inactive">Nofaol</option>
              <option value="lost">Yo'qotilgan</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? (
              <>
                <div className="loading-spinner"></div>
                {editingId ? 'Saqlanmoqda...' : 'Qo\'shilmoqda...'}
              </>
            ) : (
              <>
                <Save size={16} /> {editingId ? 'Saqlash' : 'Qo\'shish'}
              </>
            )}
          </button>
          {editingId && (
            <button type="button" className="btn-secondary" onClick={() => {
              setCustomerForm({ name: '', email: '', phone: '', company: '', status: 'lead' });
              setEditingId(null);
              toast('Tahrirlash bekor qilindi');
            }}>
              <X size={16} /> Bekor qilish
            </button>
          )}
        </div>
      </form>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mijoz</th>
              <th>Kontakt</th>
              <th>Kompaniya</th>
              <th>Holat</th>
              <th>Harakatlar</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(customer => (
              <tr key={customer.id}>
                <td>
                  <div className="customer-cell">
                    <div className="avatar">
                      <User size={16} />
                    </div>
                    <div>
                      <div className="name">{customer.name}</div>
                      <div className="email">{customer.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="contact-cell">
                    <div><Phone size={14} /> {customer.phone}</div>
                    <div><Mail size={14} /> {customer.email}</div>
                  </div>
                </td>
                <td>
                  <div className="company-cell">
                    <Building size={14} /> {customer.company || '—'}
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${customer.status}`}>
                    {customer.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view" onClick={() => toast(`"${customer.name}" profilini ko'rish`)}>
                      <Eye size={16} />
                    </button>
                    <button className="action-btn edit" onClick={() => handleCustomerEdit(customer)}>
                      <Edit size={16} />
                    </button>
                    <button className="action-btn delete" onClick={() => handleCustomerDelete(customer.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLeads = () => (
    <div className="leads">
      <div className="page-header">
        <div>
          <h2><Target size={24} /> Lidlar ({leads.length})</h2>
          <p>Barcha lidlaringizni boshqaring va kuzatib boring</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Yangi lid formasi')}>
          <Plus size={16} /> Yangi lid
        </button>
      </div>

      <form onSubmit={handleLeadSubmit} className="form-card">
        <h3><Plus size={20} /> Yangi Lid Qo'shish</h3>
        <div className="form-grid">
          <div className="form-group">
            <label><FileText size={16} /> Lid nomi *</label>
            <input
              type="text"
              placeholder="Masalan: Korxona uchun CRM"
              value={leadForm.title}
              onChange={(e) => setLeadForm({ ...leadForm, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><DollarSign size={16} /> Qiymat ($) *</label>
            <input
              type="number"
              placeholder="10000"
              value={leadForm.value}
              onChange={(e) => setLeadForm({ ...leadForm, value: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Tag size={16} /> Holat</label>
            <select
              value={leadForm.status}
              onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value })}
            >
              <option value="new">Yangi</option>
              <option value="contacted">Bog'langan</option>
              <option value="qualified">Malakali</option>
              <option value="won">Yutqazilgan</option>
              <option value="lost">Yo'qotilgan</option>
            </select>
          </div>

          <div className="form-group">
            <label><User size={16} /> Mijoz</label>
            <select
              value={leadForm.customerId}
              onChange={(e) => setLeadForm({ ...leadForm, customerId: e.target.value })}
            >
              <option value="">Mijoz tanlang</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
        <button type="submit" className="btn-primary">
          <Save size={16} /> Qo'shish
        </button>
      </form>

      <div className="leads-grid">
        {leads.map(lead => (
          <div key={lead.id} className="lead-card">
            <div className="lead-header">
              <div>
                <h4>{lead.title}</h4>
                <p className="lead-customer">
                  {customers.find(c => c.id === lead.customerId)?.name || 'Mijozsiz'}
                </p>
              </div>
              <span className={`status-badge ${lead.status}`}>
                {lead.status}
              </span>
            </div>

            <div className="lead-body">
              <div className="lead-value">
                <DollarSign size={20} /> ${lead.value?.toLocaleString() || 0}
              </div>

              <div className="lead-meta">
                <span><Calendar size={14} /> {lead.createdAt}</span>
              </div>
            </div>

            <div className="lead-actions">
              <button onClick={() => toast(`"${lead.title}" lidini tahrirlash`)}>
                <Edit size={16} />
              </button>
              <button onClick={() => toast(`"${lead.title}" uchun xabar`)}>
                <MessageSquare size={16} />
              </button>
              <button className="delete" onClick={() => {
                if (window.confirm('Lidni o\'chirishni tasdiqlaysizmi?')) {
                  setLeads(leads.filter(l => l.id !== lead.id));
                  toast.success('Lid o\'chirildi');
                }
              }}>
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTasks = () => (
    <div className="tasks">
      <div className="page-header">
        <div>
          <h2><CheckSquare size={24} /> Vazifalar ({tasks.length})</h2>
          <p>Barcha vazifalaringizni boshqaring va kuzatib boring</p>
        </div>
        <button className="btn-primary" onClick={() => toast('Yangi vazifa formasi')}>
          <Plus size={16} /> Yangi vazifa
        </button>
      </div>

      <form onSubmit={handleTaskSubmit} className="form-card">
        <h3><Plus size={20} /> Yangi Vazifa Qo'shish</h3>
        <div className="form-grid">
          <div className="form-group">
            <label><FileText size={16} /> Vazifa nomi *</label>
            <input
              type="text"
              placeholder="Masalan: Mijoz bilan uchrashuv"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><MessageSquare size={16} /> Tavsif</label>
            <textarea
              placeholder="Vazifa haqida qo'shimcha ma'lumot..."
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label><AlertCircle size={16} /> Prioritet</label>
            <select
              value={taskForm.priority}
              onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
            >
              <option value="low">Past</option>
              <option value="medium">O'rta</option>
              <option value="high">Yuqori</option>
              <option value="urgent">Shoshilinch</option>
            </select>
          </div>

          <div className="form-group">
            <label><Calendar size={16} /> Muddati</label>
            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">
          <Save size={16} /> Qo'shish
        </button>
      </form>

      <div className="tasks-board">
        <div className="tasks-column">
          <div className="column-header">
            <h3><Clock size={20} /> Rejalashtirilgan ({tasks.filter(t => t.status === 'todo').length})</h3>
          </div>
          {tasks.filter(t => t.status === 'todo').map(task => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <div className="task-check">
                  <input
                    type="checkbox"
                    checked={false}
                    onChange={() => handleTaskToggle(task.id)}
                  />
                </div>
                <div className="task-info">
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>
                </div>
              </div>

              <div className="task-footer">
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority}
                </span>
                <div className="task-actions">
                  <button onClick={() => handleTaskToggle(task.id)}>
                    <Check size={16} /> Tugatish
                  </button>
                  <button className="edit" onClick={() => toast(`"${task.title}" vazifasini tahrirlash`)}>
                    <Edit size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="tasks-column">
          <div className="column-header">
            <h3><Check size={20} /> Bajarilgan ({tasks.filter(t => t.status === 'done').length})</h3>
          </div>
          {tasks.filter(t => t.status === 'done').map(task => (
            <div key={task.id} className="task-card done">
              <div className="task-header">
                <div className="task-check">
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => handleTaskToggle(task.id)}
                  />
                </div>
                <div className="task-info">
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>
                </div>
              </div>

              <div className="task-footer">
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority}
                </span>
                <div className="task-meta">
                  <span>Tugatilgan: {task.dueDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ========== MAIN APP ==========
  return (
    <div className={`app ${theme}`}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: theme === 'dark' ? '#1e293b' : '#fff',
            color: theme === 'dark' ? '#fff' : '#000',
            border: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
          },
        }}
      />

      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <BarChart3 size={28} />
          </div>
          <h1>CRM Pro</h1>
        </div>

        <nav className="nav">
          <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <Home size={20} />
            <span>Dashboard</span>
          </button>

          <button className={`nav-item ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>
            <Users size={20} />
            <span>Mijozlar</span>
          </button>

          <button className={`nav-item ${activeTab === 'leads' ? 'active' : ''}`} onClick={() => setActiveTab('leads')}>
            <Target size={20} />
            <span>Lidlar</span>
          </button>

          <button className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
            <CheckSquare size={20} />
            <span>Vazifalar</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => toast('Sozlamalar ochiladi')}>
            <Settings size={20} />
            <span>Sozlamalar</span>
          </button>

          <div className="theme-section">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              <span>{theme === 'light' ? 'Qorong\'i' : 'Yorqin'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <h2>
              {activeTab === 'dashboard' && <><Home size={24} /> Dashboard</>}
              {activeTab === 'customers' && <><Users size={24} /> Mijozlar</>}
              {activeTab === 'leads' && <><Target size={24} /> Lidlar</>}
              {activeTab === 'tasks' && <><CheckSquare size={24} /> Vazifalar</>}
            </h2>
          </div>

          <div className="header-right">
            <div className="notifications">
              <button className="icon-btn" onClick={() => setShowNotifications(!showNotifications)}>
                <Bell size={20} />
                <span className="badge">3</span>
              </button>

              {showNotifications && (
                <div className="notifications-dropdown">
                  <div className="notification-item">
                    <div className="notification-icon">
                      <Bell size={16} />
                    </div>
                    <div className="notification-content">
                      <p>Yangi mijoz qo'shildi</p>
                      <span className="time">5 min oldin</span>
                    </div>
                  </div>
                  <div className="notification-item">
                    <div className="notification-icon">
                      <AlertCircle size={16} />
                    </div>
                    <div className="notification-content">
                      <p>3 ta vazifa muddati yaqinlashmoqda</p>
                      <span className="time">1 soat oldin</span>
                    </div>
                  </div>
                  <div className="notification-item">
                    <div className="notification-icon">
                      <TrendingUp size={16} />
                    </div>
                    <div className="notification-content">
                      <p>Daromad 12% oshdi</p>
                      <span className="time">Kecha</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="user-profile">
              <div className="avatar">
                <User size={20} />
              </div>
              <div className="user-info">
                <span className="name">Admin Foydalanuvchi</span>
                <span className="role">Administrator</span>
              </div>
              <button className="logout-btn" onClick={() => toast('Chiqish bajariladi')}>
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'customers' && renderCustomers()}
          {activeTab === 'leads' && renderLeads()}
          {activeTab === 'tasks' && renderTasks()}
        </div>

        {/* Footer */}
        <div className="footer">
          <p>© 2024 CRM Pro Tizimi. Barcha huquqlar himoyalangan.</p>
          <div className="footer-links">
            <button onClick={() => toast('Yordam ochiladi')}>Yordam</button>
            <button onClick={() => toast('Shartlar ochiladi')}>Foydalanish shartlari</button>
            <button onClick={() => toast('Maxfiylik ochiladi')}>Maxfiylik</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;