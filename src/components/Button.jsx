import React from 'react'

const Button = ({btnData, style}) => {
    return (
      <div>
      <button className={`font-medium px-6 py-2 rounded-full ${style}`}>
          {btnData}
            </button>
        </div>
  )
}

export default Button
