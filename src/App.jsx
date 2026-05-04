import React from 'react'

const App = () => {
  const [fields, setFields] = React.useState([
    { key: '', value: '' }
  ])
  const [submitted, setSubmitted] = React.useState([])
  const [editIndex, setEditIndex] = React.useState(null)
  // Handle input change for key/value
  const handleFieldChange = (idx, type, val) => {
    setFields(fields => fields.map((f, i) => i === idx ? { ...f, [type]: val } : f));
  };


  // Add a new field
  const handleAddField = () => {
    setFields(fields => [...fields, { key: '', value: '' }]);
  };

  // Remove a field
  const handleDeleteField = (idx) => {
    setFields(fields => fields.filter((_, i) => i !== idx));
  };

  // Edit a field (set as current editable, copy value to temp)
  const [editField, setEditField] = React.useState({ key: '', value: '' });
  const handleEditField = (idx) => {
    setEditIndex(idx);
    setEditField({ ...fields[idx] });
  };

  // Save edit
  const handleSaveEdit = () => {
    setFields(fields => fields.map((f, i) => i === editIndex ? { ...editField } : f));
    setEditIndex(null);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditIndex(null);
  };

  // Submit all fields
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(submitted => [...submitted, fields])
    setFields([{ key: '', value: '' }])
    setEditIndex(null)
  }

  // Professional styles
  const styles = {
    container: { maxWidth: 500, margin: '40px auto', padding: 24, borderRadius: 12, background: '#fff', boxShadow: '0 2px 16px #0001' },
    title: { fontSize: 24, fontWeight: 600, marginBottom: 16, textAlign: 'center', color: '#2d3748' },
    row: { display: 'flex', gap: 8, marginBottom: 12 },
    input: { flex: 1, padding: 8, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 },
    btn: { padding: '8px 16px', borderRadius: 6, border: 'none', background: '#3182ce', color: '#fff', fontWeight: 500, cursor: 'pointer', marginLeft: 4 },
    delBtn: { background: '#e53e3e', marginLeft: 4 },
    editBtn: { background: '#ecc94b', color: '#222', marginLeft: 4 },
    saveBtn: { background: '#38a169', marginLeft: 4 },
    area: { marginTop: 32, padding: 16, borderRadius: 8, background: '#f7fafc', minHeight: 60 },
    submitBtn: { background: '#38a169', marginLeft: 8 },
    addBtn: { background: '#3182ce', marginLeft: 8 }
  }

  return (
    <div style={styles.container}>
      <div style={styles.title}>Dynamic Input Fields</div>
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        {fields.map((field, idx) => (
          <div style={{ ...styles.row, flexWrap: 'wrap', alignItems: 'center' }} key={idx}>
            {editIndex === idx ? (
              <>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Key"
                  value={editField.key}
                  onChange={e => setEditField(f => ({ ...f, key: e.target.value }))}
                  autoFocus
                />
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Value"
                  value={editField.value}
                  onChange={e => setEditField(f => ({ ...f, value: e.target.value }))}
                />
                <button type="button" style={{ ...styles.btn, ...styles.saveBtn }} onClick={handleSaveEdit}>Save</button>
                <button type="button" style={{ ...styles.btn, background: '#a0aec0', color: '#222', marginLeft: 4 }} onClick={handleCancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Key"
                  value={field.key}
                  disabled={editIndex !== null}
                  onChange={e => handleFieldChange(idx, 'key', e.target.value)}
                />
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Value"
                  value={field.value}
                  disabled={editIndex !== null}
                  onChange={e => handleFieldChange(idx, 'value', e.target.value)}
                />
                <button type="button" style={{ ...styles.btn, ...styles.editBtn }} onClick={() => handleEditField(idx)} disabled={editIndex !== null}>Edit</button>
                <button type="button" style={{ ...styles.btn, ...styles.delBtn }} onClick={() => handleDeleteField(idx)} disabled={editIndex !== null}>Delete</button>
              </>
            )}
          </div>
        ))}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8, justifyContent: 'flex-end' }}>
          <button type="button" style={{ ...styles.btn, ...styles.addBtn }} onClick={handleAddField} disabled={editIndex !== null}>Add Field</button>
          <button type="submit" style={{ ...styles.btn, ...styles.submitBtn }} disabled={editIndex !== null}>Submit</button>
        </div>
      </form>
      <div style={styles.area}>
        <div style={{ fontWeight: 500, marginBottom: 8 }}>Submitted Data:</div>
        {submitted.length === 0 && <div style={{ color: '#888' }}>No data submitted yet.</div>}
        {submitted.map((row, i) => (
          <div key={i} style={{ marginBottom: 8, padding: 8, background: '#fff', borderRadius: 6, boxShadow: '0 1px 4px #0001', display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
            {row.map((f, j) => (
              <span key={j} style={{ marginRight: 16, marginBottom: 4 }}>
                <strong>{f.key}:</strong> {f.value}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App