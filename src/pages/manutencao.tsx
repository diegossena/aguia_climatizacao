import { NextPage } from 'next'
import React from 'react'
import * as S from 'styles'
// component
const ManutencaoPage: NextPage = () => {
  const banner_style = React.useMemo(() => ({
    backgroundImage: `radial-gradient(circle at top left, rgba(40, 40, 40, 0.59) 0%, rgba(40, 40, 40, 0.66) 100%), url(/manutencao-banner.webp)`
  }), [])
  // render
  return (
    <S.Article>
      <section style={banner_style}>
        <h1>Manutenção</h1>
      </section>
      <section>
        <h1>Manutenção Preventiva de Ar Condicionado</h1>
        <p>Sabemos que a eficiência e a durabilidade do seu sistema de ar condicionado são fundamentais para o conforto e a qualidade do ar no seu ambiente. Aqui, oferecemos serviços especializados em manutenção preventiva para garantir o funcionamento perfeito do seu sistema, prolongando sua vida útil e evitando problemas futuros.</p>
        <p>A manutenção preventiva é a chave para garantir um desempenho eficiente e confiável do seu ar condicionado. Nossos técnicos altamente capacitados seguem os mais altos padrões da indústria para realizar inspeções regulares e completas em seu sistema. Ao adotar a manutenção preventiva, você pode desfrutar dos seguintes benefícios:</p>
        <p>1. Eficiência energética: Uma manutenção preventiva adequada otimiza o desempenho do seu sistema de ar condicionado, resultando em um consumo de energia mais eficiente e redução dos custos de operação.</p>
        <p>2. Qualidade do ar interno: A limpeza regular dos filtros e dutos de ar remove poeira, alérgenos e partículas, melhorando a qualidade do ar que você respira e reduzindo os riscos à saúde.</p>
        <p>3. Prolongamento da vida útil: A manutenção preventiva reduz o desgaste e a deterioração dos componentes do seu sistema de ar condicionado, prolongando sua vida útil e evitando a necessidade de substituições prematuras.</p>
        <p>4. Evita falhas e reparos dispendiosos: Ao identificar problemas potenciais antes que se tornem grandes falhas, a manutenção preventiva ajuda a evitar interrupções no funcionamento do seu sistema e custos elevados de reparo.</p>
        <p>5. Conforto contínuo: Com a manutenção preventiva, seu sistema de ar condicionado opera de maneira consistente e confiável, proporcionando um ambiente confortável durante todo o ano.</p>
        <p>Nossa equipe especializada está pronta para fornecer um serviço de manutenção preventiva personalizado para atender às necessidades do seu sistema de ar condicionado. Seguimos um cronograma de manutenção regular, inspecionando minuciosamente seu sistema, realizando limpezas e ajustes, verificando a pressão e os níveis de refrigerante, além de identificar e resolver problemas antes que eles se agravem.</p>
        <p>Não deixe a saúde e o desempenho do seu sistema de ar condicionado ao acaso. Entre em contato conosco hoje mesmo para agendar a manutenção preventiva e garantir o funcionamento perfeito do seu sistema. Nossa equipe está comprometida em proporcionar a você um ambiente confortável, com ar limpo e uma operação eficiente do seu ar condicionado.</p>
      </section>
      <section>
        <h1>Manutenção Corretiva de Ar Condicionado</h1>
        <p>Sabemos que mesmo com uma manutenção preventiva adequada, problemas imprevistos podem ocorrer no seu sistema de ar condicionado. Aqui, oferecemos serviços especializados em manutenção corretiva para resolver essas questões de forma rápida e eficiente, garantindo o funcionamento perfeito do seu sistema.</p>
        <p>A manutenção corretiva é essencial quando seu sistema de ar condicionado apresenta falhas, mau funcionamento ou qualquer tipo de problema. Nossa equipe altamente qualificada e experiente está pronta para diagnosticar e solucionar essas questões de maneira profissional. Ao contar com nossos serviços de manutenção corretiva, você pode desfrutar dos seguintes benefícios:</p>
        <p>1. Diagnóstico preciso: Nossos técnicos são especializados em identificar a causa raiz dos problemas no seu sistema de ar condicionado. Utilizamos equipamentos avançados para um diagnóstico preciso e rápido.</p>
        <p>2. Reparos profissionais: Com nossa expertise e conhecimento técnico, realizamos reparos eficientes e duradouros em seu sistema de ar condicionado. Nosso objetivo é restaurar o funcionamento perfeito do seu sistema o mais rápido possível.</p>
        <p>3. Peças de reposição de qualidade: Utilizamos apenas peças de reposição genuínas e de alta qualidade em todos os reparos. Isso garante a durabilidade e o desempenho ideal do seu sistema de ar condicionado.</p>
        <p>4. Minimização do tempo de inatividade: Com uma resposta rápida e soluções eficientes, minimizamos o tempo de inatividade do seu sistema de ar condicionado, garantindo o conforto e a qualidade do ar no seu ambiente.</p>
        <p>5. Suporte contínuo: Além de realizar os reparos necessários, fornecemos orientações e recomendações para evitar problemas futuros e manter seu sistema de ar condicionado em bom estado de funcionamento.</p>
        <p>Nossa equipe está pronta para atender às suas necessidades de manutenção corretiva de ar condicionado. Quando você nos contatar, faremos uma avaliação completa do seu sistema, identificando os problemas e apresentando as melhores soluções para restaurar seu funcionamento perfeito.</p>
        <p>Não deixe os problemas no seu sistema de ar condicionado afetarem seu conforto. Entre em contato conosco hoje mesmo e confie em nossa equipe para fornecer serviços de manutenção corretiva profissionais, garantindo que seu sistema de ar condicionado volte a operar de forma eficiente e confiável.</p>
      </section>
    </S.Article>
  )
}
export default ManutencaoPage