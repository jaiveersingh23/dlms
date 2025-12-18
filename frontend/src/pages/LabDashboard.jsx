import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ClipboardList, PlusCircle, FileText, Activity, Download, CheckCircle, Save, Trash2 } from 'lucide-react';

const LabDashboard = () => {
    // Data State
    const [tasks, setTasks] = useState([]);
    const [catalog, setCatalog] = useState([]);
    const [loading, setLoading] = useState(false);

    // Create Task State
    const [newTask, setNewTask] = useState({
        patientName: '',
        patientAge: '',
        patientGender: 'Male',
        contactNumber: '',
        testCodes: []
    });

    // Modal/View State
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null); // For result entry
    const [resultForm, setResultForm] = useState({}); // { testCode: { param: value } }

    const API_BASE = "http://localhost:8080";

    useEffect(() => {
        fetchCatalog();
        fetchTasks();
    }, []);

    const fetchCatalog = async () => {
        try {
            const res = await axios.get(`${API_BASE}/api/catalog`); // Catalog Controller
            setCatalog(res.data);
        } catch (e) {
            console.error("Error fetching catalog", e);
        }
    };

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`${API_BASE}/api/lab/tasks`);
            // Sort by Date Desc
            const sorted = res.data.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
            setTasks(sorted);
        } catch (e) {
            console.error("Error fetching tasks", e);
        }
    };

    const seedCatalog = async () => {
        const tests = [
            { code: 'CBC', name: 'Complete Blood Count', price: 15, tat: '12h', specimenType: 'Blood', referenceRange: 'N/A', unit: 'N/A' },
            { code: 'LIPID', name: 'Lipid Profile', price: 25, tat: '24h', specimenType: 'Blood', referenceRange: '< 200', unit: 'mg/dL' },
            { code: 'URINE', name: 'Urine Analysis', price: 10, tat: '4h', specimenType: 'Urine', referenceRange: 'N/A', unit: 'N/A' },
            { code: 'TSH', name: 'Thyroid Stimulating Hormone', price: 20, tat: '24h', specimenType: 'Blood', referenceRange: '0.4-4.0', unit: 'mIU/L' },
            { code: 'GLU', name: 'Fasting Blood Sugar', price: 12, tat: '8h', specimenType: 'Blood', referenceRange: '70-100', unit: 'mg/dL' }
        ];
        var count = 0;
        for (const t of tests) {
            try {
                await axios.post(`${API_BASE}/api/catalog`, t);
                count++;
            } catch (e) { console.error(e); }
        }
        fetchCatalog();
        alert(`Catalog Populated with ${count} tests!`);
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await axios.post(`${API_BASE}/api/lab/tasks`, newTask);
            alert("Task Created Successfully!");
            setShowCreateForm(false);
            setNewTask({ patientName: '', patientAge: '', patientGender: 'Male', contactNumber: '', testCodes: [] });
            fetchTasks();
        } catch (err) {
            alert("Failed to create task: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (taskId, newStatus) => {
        try {
            await axios.put(`${API_BASE}/api/lab/tasks/${taskId}/status?status=${newStatus}`);
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        try {
            await axios.delete(`${API_BASE}/api/lab/tasks/${taskId}`);
            alert("Task deleted successfully");
            fetchTasks();
        } catch (err) {
            alert("Failed to delete task: " + (err.response?.data?.message || err.message));
        }
    };

    const handleOpenResults = (task) => {
        setSelectedTask(task);
        // Initialize result form with existing results or empty
        const initialResults = task.results || {};
        // Ensure structure
        task.testCodes.forEach(code => {
            if (!initialResults[code]) initialResults[code] = {};
        });
        setResultForm(initialResults);
    };

    const handleSaveResults = async () => {
        try {
            await axios.put(`${API_BASE}/api/lab/tasks/${selectedTask.id}/results`, resultForm);
            alert("Results Saved!");
            setSelectedTask(null);
            fetchTasks();
        } catch (err) {
            alert("Failed to save results");
        }
    };

    const toggleTestSelection = (code) => {
        setNewTask(prev => {
            const current = prev.testCodes;
            if (current.includes(code)) {
                return { ...prev, testCodes: current.filter(c => c !== code) };
            } else {
                return { ...prev, testCodes: [...current, code] };
            }
        });
    };

    const getRequiredSamples = () => {
        const samples = new Set();
        newTask.testCodes.forEach(code => {
            const test = catalog.find(t => t.code === code);
            if (test && test.specimenType) samples.add(test.specimenType);
        });
        return Array.from(samples).join(', ');
    };

    const downloadReport = (taskId) => {
        window.open(`${API_BASE}/api/reports/${taskId}/download`, '_blank');
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Header / Actions */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Activity color="var(--color-primary)" />
                    Lab Dashboard
                </h2>
                <button className="btn btn-primary flex gap-2" onClick={() => setShowCreateForm(true)}>
                    <PlusCircle size={20} />
                    New Task
                </button>
            </div>

            {/* Create Task Form (Modal-ish) */}
            {showCreateForm && (
                <div className="glass-panel animate-fade-in">
                    <h3 className="mb-4 text-xl">Create New Patient Task</h3>
                    <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                        <div className="grid grid-2 gap-4">
                            <input className="input-field" placeholder="Patient Name" required value={newTask.patientName} onChange={e => setNewTask({ ...newTask, patientName: e.target.value })} />
                            <div className="flex gap-2">
                                <input className="input-field" type="number" placeholder="Age" required value={newTask.patientAge} onChange={e => setNewTask({ ...newTask, patientAge: e.target.value })} />
                                <select className="input-field" value={newTask.patientGender} onChange={e => setNewTask({ ...newTask, patientGender: e.target.value })}>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <input className="input-field" placeholder="Contact Number" value={newTask.contactNumber} onChange={e => setNewTask({ ...newTask, contactNumber: e.target.value })} />
                        </div>

                        <div className="bg-black/20 p-4 rounded-lg">
                            <h4 className="mb-2 text-sm text-muted">Select Tests</h4>
                            <div className="grid grid-cols-3 gap-2">
                                {catalog.map(t => (
                                    <label key={t.code} className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-2 rounded">
                                        <input
                                            type="checkbox"
                                            checked={newTask.testCodes.includes(t.code)}
                                            onChange={() => toggleTestSelection(t.code)}
                                        />
                                        <span>{t.name} ({t.code})</span>
                                    </label>
                                ))}
                            </div>
                            {catalog.length === 0 && (
                                <button type="button" className="btn btn-sm btn-ghost mt-2" onClick={seedCatalog}>
                                    Populate Default Tests
                                </button>
                            )}
                        </div>

                        {newTask.testCodes.length > 0 && (
                            <div className="bg-blue-500/20 p-3 rounded text-blue-200">
                                <strong>Required Samples:</strong> {getRequiredSamples()}
                            </div>
                        )}

                        <div className="flex gap-2 justify-end mt-2">
                            <button type="button" className="btn btn-ghost" onClick={() => setShowCreateForm(false)}>Cancel</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Creating...' : 'Create Task'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Task List */}
            <div className="glass-panel">
                <h3 className="mb-4 text-xl flex items-center gap-2">
                    <ClipboardList />
                    Active Tasks
                </h3>
                {tasks.length === 0 ? (
                    <p className="text-muted text-center py-8">No tasks found. Create one above.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 text-muted text-sm">
                                    <th className="p-3">Ref ID</th>
                                    <th className="p-3">Patient</th>
                                    <th className="p-3">Tests</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                    <th className="p-3">Report</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tasks.map(task => (
                                    <tr key={task.id} className="border-b border-white/5 hover:bg-white/5">
                                        <td className="p-3 font-mono text-sm opacity-70">{task.id}</td>
                                        <td className="p-3">
                                            <div>{task.patientName}</div>
                                            <div className="text-xs text-muted">{task.patientAge} / {task.patientGender}</div>
                                        </td>
                                        <td className="p-3">
                                            {task.testCodes.map(c => (
                                                <span key={c} className="bg-white/10 px-2 py-0.5 rounded text-xs mr-1">{c}</span>
                                            ))}
                                        </td>
                                        <td className="p-3">
                                            <select
                                                className="bg-black/30 border border-white/10 rounded px-2 py-1 text-sm outline-none focus:border-primary"
                                                value={task.status}
                                                onChange={(e) => handleStatusUpdate(task.id, e.target.value)}
                                            >
                                                <option value="PENDING">Pending</option>
                                                <option value="SAMPLE_COLLECTED">Sample Collected</option>
                                                <option value="PROCESSING">Processing</option>
                                                <option value="COMPLETED">Completed</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <button
                                                    className="btn btn-sm btn-ghost text-primary hover:text-white"
                                                    onClick={() => handleOpenResults(task)}
                                                >
                                                    Results
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-ghost text-red-400 hover:text-white"
                                                    onClick={() => handleDeleteTask(task.id)}
                                                    title="Delete Task"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            {task.status === 'COMPLETED' ? (
                                                <button
                                                    className="btn btn-sm btn-ghost text-green-400 hover:text-white flex items-center gap-1"
                                                    onClick={() => downloadReport(task.id)}
                                                >
                                                    <Download size={14} /> Download
                                                </button>
                                            ) : (
                                                <span className="text-muted text-xs">-</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Results Entry Modal */}
            {selectedTask && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="glass-panel w-full max-w-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Enter Results: {selectedTask.patientName}</h3>
                            <button onClick={() => setSelectedTask(null)} className="text-muted hover:text-white">✕</button>
                        </div>

                        <div className="flex flex-col gap-6">
                            {selectedTask.testCodes.map(code => {
                                const testInfo = catalog.find(t => t.code === code) || { name: code, unit: '', referenceRange: '' };
                                return (
                                    <div key={code} className="bg-white/5 p-4 rounded border border-white/10">
                                        <div className="flex justify-between mb-2">
                                            <span className="font-bold text-primary">{testInfo.name}</span>
                                            <span className="text-xs text-muted">Ref: {testInfo.referenceRange} {testInfo.unit}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <input
                                                className="input-field flex-1"
                                                placeholder="Result Value"
                                                value={resultForm[code]?.value || ''}
                                                onChange={(e) => setResultForm({
                                                    ...resultForm,
                                                    [code]: { ...resultForm[code], value: e.target.value } // Simplified: "value" key
                                                })}
                                            />
                                            {/* Could add more fields like comments here */}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-end gap-2 mt-8">
                            <button className="btn btn-ghost" onClick={() => setSelectedTask(null)}>Cancel</button>
                            <button className="btn btn-primary flex items-center gap-2" onClick={handleSaveResults}>
                                <Save size={18} /> Save Results
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LabDashboard;
