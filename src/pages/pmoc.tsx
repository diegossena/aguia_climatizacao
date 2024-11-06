import { NextPage } from 'next'
import React from 'react'
import * as S from 'styles'
// component
const PMOCPage: NextPage = () => {
  const banner_style = React.useMemo(() => ({
    backgroundImage: `radial-gradient(circle at top left, rgba(40, 40, 40, 0.59) 0%, rgba(40, 40, 40, 0.66) 100%), url(/manutencao-banner.webp)`
  }), [])
  // render
  return (
    <S.Article>
      <section style={banner_style}>
        <h1>PMOC</h1>
      </section>
      <section>
        <h1>PMOC</h1>
        <p>Se você é proprietário ou responsável por um sistema de ar condicionado, é fundamental garantir sua eficiência e segurança. Aqui, oferecemos informações valiosas sobre o PMOC, bem como sobre a Anotação de Responsabilidade Técnica (ART) e a lei federal 13.589/2018, que regulamenta essa importante medida.</p>
        <p>O PMOC é um plano personalizado que aborda a manutenção, operação e controle adequados do sistema de ar condicionado. Sua implementação é essencial para assegurar o bom funcionamento do sistema, preservar a qualidade do ar interno e evitar problemas de saúde e inconvenientes para os ocupantes do ambiente.</p>
        <p>De acordo com a lei federal 13.589/2018, é obrigatória a elaboração e execução do PMOC em edificações e instalações que possuam sistemas de climatização com capacidade acima de uma determinada potência térmica. Essa legislação busca garantir a segurança e a saúde dos usuários, além de promover a eficiência energética e a qualidade do ar interno.</p>
        <p>A ART é um documento emitido por um profissional habilitado, geralmente um engenheiro mecânico ou técnico em refrigeração, que atesta a responsabilidade técnica pela execução do PMOC. Essa anotação é necessária para comprovar que o plano foi elaborado e está sendo executado de acordo com as normas e diretrizes técnicas vigentes.</p>
        <p>Ao adotar o PMOC e obter a ART, você estará cumprindo as exigências legais e desfrutando dos seguintes benefícios:</p>
        <p>1. Qualidade do ar interno: O PMOC garante a manutenção adequada do sistema de ar condicionado, eliminando a sujeira, a poeira e os poluentes que podem comprometer a qualidade do ar interno.</p>
        <p>2. Eficiência energética: A manutenção regular do sistema de ar condicionado contribui para a sua eficiência energética, resultando em economia de energia e redução dos custos operacionais.</p>
        <p>3. Segurança e saúde: A correta operação e manutenção do sistema de ar condicionado evita problemas de saúde relacionados à má qualidade do ar, além de garantir a segurança dos ocupantes do ambiente.</p>
        <p>4. Conformidade legal: A elaboração do PMOC e a obtenção da ART são requisitos legais para edificações e instalações que possuem sistemas de climatização, assegurando que você esteja em conformidade com a legislação vigente.</p>
        <p>5. Prolongamento da vida útil do sistema: A manutenção adequada, conforme o PMOC, contribui para prolongar a vida útil do sistema de ar condicionado, evitando falhas prematuras e custos de reparo.</p>
        <p>Nossa equipe de profissionais altamente qualificados está pronta para auxiliá-lo na elaboração e execução do PMOC, bem como na obtenção da ART. Nós garantimos que seu sistema de ar condicionado estará em conformidade com as normas técnicas e legais, proporcionando um ambiente seguro, saudável e confortável.</p>
        <p>Não comprometa a qualidade do ar interno nem a conformidade legal do seu sistema de ar condicionado. Entre em contato conosco hoje mesmo e saiba como podemos ajudar você na implementação do PMOC e na obtenção da ART. Nossa equipe está pronta para fornecer suporte especializado, garantindo o funcionamento eficiente e seguro do seu sistema de climatização.</p>
      </section>
    </S.Article>
  )
}
export default PMOCPage