import {useState} from 'react'
import {
  MainContainer,
  MyContainer,
  CardHeading,
  ImageContainer,
  TextContainer,
  FormContainer,
  Input,
  PaymentHeading,
  Underline,
  CardHolder,
  CardNumber,
  CardName,
} from './styledComponents'

const CreditCard = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')

  return (
    <MainContainer>
      <MyContainer>
        <CardHeading>Credit Card</CardHeading>
        <Underline />
        <ImageContainer data-testid="creditCard">
          <CardNumber>{cardNumber}</CardNumber>
          <CardHolder>CARDHOLDER NAME</CardHolder>
          <CardName>{cardName.toUpperCase()}</CardName>
        </ImageContainer>
      </MyContainer>

      <TextContainer>
        <FormContainer>
          <PaymentHeading>Payment Method</PaymentHeading>
          <Input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={e => setCardNumber(e.target.value)}
          />
          <br />
          <br />
          <Input
            type="text"
            placeholder="Cardholder Name"
            value={cardName}
            onChange={e => setCardName(e.target.value)}
          />
        </FormContainer>
      </TextContainer>
    </MainContainer>
  )
}

export default CreditCard
