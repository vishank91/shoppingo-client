import React, { useState } from 'react'
import Breadcrum from '../components/Breadcrum'
import { Link, useNavigate } from 'react-router-dom'

export default function ForgetPassword1() {
    let [username, setUsername] = useState("")
    let [errorMessage, setErrorMessage] = useState("")

    let navigate = useNavigate()

    async function postData(e) {
        e.preventDefault()
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/user/forget-password1`, {
            method: "POST",
            headers: {
                "authorization": import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify({ username: username })
        })
        response = await response.json()
        if (response.result === "Done") {
            localStorage.setItem("reset-password-username", username)
            navigate("/forget-password2")
        }
        else
            setErrorMessage(response.reason)
    }
    return (
        <div className="page-content">
            <Breadcrum title="Reset Password" />
            <section className="py-5">
                <div className="container">

                    <div className="row">
                        <div className="col-12 col-lg-8 col-xl-7 col-xxl-5 mx-auto">
                            <div className="card rounded-0">
                                <div className="card-body p-4">
                                    <h4 className="mb-4 fw-bold text-center">Reset Password</h4>

                                    <form onSubmit={postData}>
                                        <div className="row g-4">
                                            <div className="col-12">
                                                <label htmlFor="username" className="form-label">Username</label>
                                                <input type="text" name='username' onChange={(e) => setUsername(e.target.value)} className={`${errorMessage ? 'border-danger' : 'border-dark'} form-control rounded-0`} id="username" placeholder='Please Enter Username or Your Registered Email Address' />
                                                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
                                            </div>
                                            <div className="col-12">
                                                <button type="submit" className="btn btn-dark rounded-0 btn-ecomm w-100">Submit</button>
                                            </div>
                                            <div className="col-12 text-center">
                                                <Link className="mb-0 rounded-0 w-100 btn  btn-ecomm border border-dark" to="/login"><i className="bi bi-arrow-left me-2"></i>Return to Login</Link>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
