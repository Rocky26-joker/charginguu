import React, { useState, useEffect, useRef } from 'react'
import { Zap, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react'
import './RegForm.css'

const FONT_LINK_ID = 'charginguu-fonts'

function useGoogleFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return
    const link = document.createElement('link')
    link.id = FONT_LINK_ID
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap'
    document.head.appendChild(link)
  }, [])
}

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function validateField(name, value, allValues) {
  switch (name) {
    case 'fullName':
      if (!value.trim()) return 'Enter your full name.'
      if (value.trim().length < 2) return 'Name looks too short.'
      return ''
    case 'email':
      if (!value.trim()) return 'Enter your email address.'
      const basicEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!basicEmail.test(value)) return "That doesn't look like a valid email."
      if (!/@gmail\.com$/i.test(value.trim()))
        return 'Only Gmail addresses are accepted (must end in @gmail.com).'
      return ''
    case 'password':
      if (!value) return 'Create a password.'
      if (value.length < 8) return 'Password needs at least 8 characters.'
      if (!/[0-9]/.test(value)) return 'Include at least one number.'
      return ''
    case 'confirmPassword':
      if (!value) return 'Re-enter your password.'
      if (value !== allValues.password) return "Passwords don't match."
      return ''
    default:
      return ''
  }
}

function validateAll(values) {
  const errors = {}
  Object.keys(values).forEach((key) => {
    const msg = validateField(key, values[key], values)
    if (msg) errors[key] = msg
  })
  return errors
}

export default function RegistrationForm() {
  useGoogleFonts()

  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [registered, setRegistered] = useState(false)
  const nameInputRef = useRef(null)

  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, nextValues),
        ...(name === 'password'
          ? {
            confirmPassword: validateField(
              'confirmPassword',
              nextValues.confirmPassword,
              nextValues,
            ),
          }
          : {}),
      }))
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value, values) }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const allErrors = validateAll(values)
    setErrors(allErrors)
    setTouched({ fullName: true, email: true, password: true, confirmPassword: true })

    if (Object.keys(allErrors).length > 0) return

    setSubmitting(true)

    setTimeout(() => {
      const firstName = values.fullName.trim().split(' ')[0]
      const message = `Welcome, ${firstName}! You've been successfully registered with charginguu.`

      console.log(`✅ ${message}`, {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
      })

      setSubmitting(false)
      setRegistered(true)
    }, 600)
  }

  function handleReset() {
    setValues(initialForm)
    setErrors({})
    setTouched({})
    setRegistered(false)
  }

  return (
    <div className="cg-page">
      <div className="cg-card">
        <div className="cg-glow" aria-hidden="true" />

        <div className="cg-brand">
          <span className="cg-brand-icon">
            <Zap size={17} color="#0B1220" fill="#0B1220" strokeWidth={2} />
          </span>
          <span className="cg-brand-name">charginguu</span>
        </div>

        {!registered ? (
          <>
            <h1 className="cg-heading">Create your account</h1>
            <p className="cg-subtext">Sign up with your Gmail address to get started.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="cg-field">
                <label className="cg-label" htmlFor="fullName">
                  Full name
                </label>
                <div className="cg-input-wrap">
                  <input
                    ref={nameInputRef}
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="cg-input"
                    placeholder="Your name"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    aria-describedby="fullName-error"
                    autoComplete="name"
                  />
                </div>
                {touched.fullName && errors.fullName && (
                  <div className="cg-error" id="fullName-error">
                    <AlertCircle size={13} />
                    <span>{errors.fullName}</span>
                  </div>
                )}
              </div>

              <div className="cg-field">
                <label className="cg-label" htmlFor="email">
                  Email address
                </label>
                <div className="cg-input-wrap">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="cg-input"
                    placeholder="you@gmail.com"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby="email-error"
                    autoComplete="email"
                  />
                </div>
                {touched.email && errors.email && (
                  <div className="cg-error" id="email-error">
                    <AlertCircle size={13} />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              <div className="cg-field">
                <label className="cg-label" htmlFor="password">
                  Password
                </label>
                <div className="cg-input-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    className="cg-input cg-input--with-toggle"
                    placeholder="Create a password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.password && errors.password)}
                    aria-describedby="password-error"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="cg-toggle-visibility"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex={0}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <div className="cg-error" id="password-error">
                    <AlertCircle size={13} />
                    <span>{errors.password}</span>
                  </div>
                )}
              </div>

              <div className="cg-field">
                <label className="cg-label" htmlFor="confirmPassword">
                  Confirm password
                </label>
                <div className="cg-input-wrap">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    className="cg-input cg-input--with-toggle"
                    placeholder="Re-enter password"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}
                    aria-describedby="confirmPassword-error"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="cg-toggle-visibility"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    tabIndex={0}
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {touched.confirmPassword && errors.confirmPassword && (
                  <div className="cg-error" id="confirmPassword-error">
                    <AlertCircle size={13} />
                    <span>{errors.confirmPassword}</span>
                  </div>
                )}
              </div>

              <button type="submit" className="cg-submit" disabled={submitting}>
                {submitting ? 'Registering…' : 'Register account'}
              </button>

              <p className="cg-hint">Only @gmail.com addresses are accepted.</p>
            </form>
          </>
        ) : (
          <div className="cg-success">
            <div className="cg-success-icon">
              <CheckCircle2 size={28} color="#B6FF3C" />
            </div>
            <h2 className="cg-success-title">Welcome aboard 🎉</h2>
            <p className="cg-success-text">
              <strong>{values.fullName.trim().split(' ')[0]}</strong>, you've been successfully
              registered with <strong>charginguu</strong>. Check the console for the full log.
            </p>
            <button type="button" className="cg-secondary-btn" onClick={handleReset}>
              Register another account
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
