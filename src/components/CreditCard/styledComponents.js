import styled from 'styled-components'

export const MainContainer = styled.div`
  display: flex;
`

export const MyContainer = styled.div`
  height: 100vh;
  width: 50vw;
  background-color: #3b4b69;
`

export const CardHeading = styled.h1`
  color: #fff;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
  padding-top: 40px;
`

export const ImageContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  height: 200px;
  width: 350px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.2);
  margin-left: 170px;
`

export const TextContainer = styled.div`
  height: 100vh;
  width: 50vw;
  background-color: #ffffff;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.2);
  margin-top: 100px;
  width: 500px;
  margin-left: 100px;
`

export const Input = styled.input``

export const PaymentHeading = styled.h1`
  color: #344e7a;
  font-size: 24px;
  margin-bottom: 20px;
  text-align: center;
  padding-top: 40px;
`

export const Underline = styled.hr`
  border-bottom: 3px solid #ffd773;
  max-width: 300px;
  margin: 20px auto;
`

export const CardHolder = styled.p`
  color: #fff;
  font-size: 16px;
  margin-bottom: 20px;
  text-align: center;
`

export const CardNumber = styled.p`
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  paddting-top:20px
`

export const CardName = styled.p`
  font-size: 14px;
  color: #ffffff;
  text-align:center;
`
