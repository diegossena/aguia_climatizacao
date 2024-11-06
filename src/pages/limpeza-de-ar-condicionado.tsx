import { NextPage } from 'next'
import React from 'react'
import * as S from 'styles'
// component
const LimpezaDeArCondicionadoPage: NextPage = () => {
  const banner_style = React.useMemo(() => ({
    backgroundImage: `radial-gradient(circle at top left, rgba(40, 40, 40, 0.59) 0%, rgba(40, 40, 40, 0.66) 100%), url(/limpeza-de-ar-condicionado-banner.jpg)`
  }), [])
  // render
  return (
    <S.Article>
      <section style={banner_style}>
        <h1>Limpeza de ar condicionado</h1>
      </section>
      <section>
        <h1>Limpeza de ar condicionado</h1>
        <h2>Limpeza de Ar Condicionado: Cuide da Qualidade do Ar que Você Respira</h2>
        <p>Manter o ar que respiramos livre de impurezas é essencial para a saúde e o bem-estar. A <strong>limpeza de ar condicionado</strong> é uma das formas mais eficazes de garantir que o ambiente esteja sempre confortável e saudável. Quando falamos em qualidade do ar, não se trata apenas de frescor, mas também de saúde. Afinal, quem não gostaria de ter um ambiente livre de poeira, alérgenos e outros poluentes? A Climagel oferece um serviço especializado de limpeza de ar condicionado, proporcionando uma experiência personalizada e resultados de alta qualidade.</p>
        <h2>O Que é Limpeza de Ar Condicionado?</h2>
        <p>A <strong>limpeza de ar condicionado</strong> consiste na remoção de sujeira, poeira e alérgenos que se acumulam no sistema. Com o tempo, essas partículas se alojam nos filtros e nas partes internas do aparelho, afetando tanto a eficiência do ar condicionado quanto a qualidade do ar.</p>
        <h2>Por Que a Limpeza é Importante?</h2>
        <p>Ter um ar condicionado limpo não é apenas uma questão de higiene, mas também de saúde. Quando o aparelho não recebe a devida manutenção, ele acumula bactérias, fungos e outros microrganismos prejudiciais à saúde. Isso significa que, ao invés de purificar o ar, o aparelho pode estar espalhando poluentes no ambiente.</p>
        <h2>Como a Sujeira Afeta a Saúde</h2>
        <p>Um ar condicionado sujo é um risco à saúde, principalmente para pessoas com alergias e problemas respiratórios. O acúmulo de poeira e ácaros no aparelho pode causar alergias, irritação nos olhos, nariz e garganta, além de piorar condições como asma e rinite. Imagine respirar um ar que, ao invés de refrescar, compromete o bem-estar de todos.</p>
        <h2>Benefícios da Limpeza Regular</h2>
        <p>A limpeza regular traz diversas vantagens para o seu aparelho de ar condicionado:</p>
      </section>
    </S.Article>
  )
}
export default LimpezaDeArCondicionadoPage