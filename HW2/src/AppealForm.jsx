import { createContext, useContext, useState } from 'react'

const AppealFormContext = createContext(null)

function AppealField({ name, label, as: Input = 'input' }) {
  const { draft, errors, updateField } = useContext(AppealFormContext)
  const error = draft[name] !== undefined ? errors[name] : ''
  const inputId = `appeal-${name}`

  return (
    <div>
      <label htmlFor={inputId}>{label}</label>
      <br />
      <Input
        id={inputId}
        name={name}
        value={draft[name] ?? ''}
        onChange={(event) => updateField(name, event.target.value)}
        onBlur={(event) => {
          if (draft[name] === undefined) {
            updateField(name, event.target.value)
          }
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        required
      />
      {error && <p id={`${inputId}-error`}>{error}</p>}
    </div>
  )
}

export default function AppealForm({ deadlineMs, isExpired }) {
  const [draft, setDraft] = useState({})
  const [checked, setChecked] = useState(false)

  const errors = {
    name: draft.name?.trim() ? '' : 'Nhập tên người gửi.',
    reason: (draft.reason ?? '').trim().length >= 20
      ? ''
      : 'Lý do cần ít nhất 20 ký tự.',
  }
  const isValid = !errors.name && !errors.reason

  function updateField(name, value) {
    setDraft((current) => ({ ...current, [name]: value }))
    setChecked(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setChecked(isValid && Date.now() < deadlineMs)
  }

  return (
    <AppealFormContext.Provider value={{ draft, errors, updateField }}>
      <form onSubmit={handleSubmit}>
        <h2>Form kháng cáo</h2>
        <AppealField name="name" label="Tên người gửi" />
        <AppealField name="reason" label="Lý do kháng cáo" as="textarea" />
        <button type="submit" disabled={!isValid || isExpired}>
          Kiểm tra kháng cáo
        </button>
        {checked && !isExpired && (
          <p role="status">Thông tin kháng cáo hợp lệ.</p>
        )}
      </form>
    </AppealFormContext.Provider>
  )
}