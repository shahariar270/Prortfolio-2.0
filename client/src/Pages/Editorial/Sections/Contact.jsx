import React, { useEffect } from 'react'
import { Field, Form, Formik } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { API_URL } from '../../../config/api'
import { fetchContent } from '../../../store/slices/contentSlice'
import { projectTypes } from '../content'

export const Contact = () => {
    const dispatch = useDispatch()
    const contact = useSelector((state) => state.content.contact)
    const footer = useSelector((state) => state.content.footer)

    useEffect(() => {
        dispatch(fetchContent())
    }, [dispatch])

    const social = contact?.social || []

    const handleSubmit = async (values, { resetForm }) => {
        try {
            const response = await fetch(`${API_URL}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            })
            const data = await response.json()

            if (data.success) {
                alert('Message sent successfully!')
            } else {
                alert('Failed to send message.')
            }
        } catch (error) {
            console.error(error)
            alert('Error sending message.')
        } finally {
            resetForm()
        }
    }

    return (
        <section id="sec-contact" className="st-editorial__section st-editorial__contact">
            <p className="st-editorial__eyebrow">Contact</p>
            <h2 className="st-editorial__heading">Let's Build Something Meaningful.</h2>
            <div className="st-editorial__contact-grid">
                <div className="st-editorial__contact-info">
                    {contact?.intro && <p>{contact.intro}</p>}
                    <div className="st-editorial__contact-lines">
                        {contact?.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
                        {(contact?.phone || contact?.location) && (
                            <span>
                                {contact.phone}
                                {contact.phone && contact.location ? ' · ' : ''}
                                {contact.location}
                            </span>
                        )}
                    </div>
                    {contact?.email && (
                        <a className="st-editorial__btn st-editorial__btn--ghost st-editorial__contact-mail" href={`mailto:${contact.email}`}>
                            Send Me an Email
                        </a>
                    )}
                    <div className="st-editorial__contact-social">
                        {social.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={item.label}
                            >
                                <i className={item.icon}></i> {item.label}
                            </a>
                        ))}
                    </div>
                </div>
                <Formik initialValues={{ name: '', email: '', projectType: '', content: '' }} onSubmit={handleSubmit}>
                    <Form className="st-editorial__contact-form">
                        <label className="st-editorial__contact-field">
                            <span>Your Name</span>
                            <Field as="input" name="name" placeholder="Jane Doe" autoComplete="name" required />
                        </label>
                        <label className="st-editorial__contact-field">
                            <span>Business Email</span>
                            <Field
                                as="input"
                                type="email"
                                name="email"
                                placeholder="you@company.com"
                                autoComplete="email"
                                required
                            />
                        </label>
                        <label className="st-editorial__contact-field">
                            <span>Project Type</span>
                            <Field as="select" name="projectType" required>
                                <option value="" disabled>
                                    Select a project type
                                </option>
                                {projectTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </Field>
                        </label>
                        <label className="st-editorial__contact-field">
                            <span>Project Details</span>
                            <Field
                                as="textarea"
                                name="content"
                                placeholder="Tell me about the problem, product idea, or application you want to improve…"
                                required
                            />
                        </label>
                        <button type="submit">Discuss Your Project</button>
                    </Form>
                </Formik>
            </div>
            {footer && <p className="st-editorial__footer">{footer}</p>}
        </section>
    )
}
