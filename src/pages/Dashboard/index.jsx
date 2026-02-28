import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './style-dashboard.css'
import Trash from '../../assets/trash.svg'
import api from '../../services/api'

const token = localStorage.getItem('token')
// console.log(localStorage)

function Home() {

  return (
    <>
      <h1>testeteste</h1>
    </>
  )
}

export default Home
