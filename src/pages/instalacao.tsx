import { NextPage } from 'next'
import React from 'react'
import * as S from 'styles'
// component
const InstalacaoPage: NextPage = () => {
  const banner_style = React.useMemo(() => ({
    backgroundImage: `radial-gradient(circle at top left, rgba(40, 40, 40, 0.59) 0%, rgba(40, 40, 40, 0.66) 100%), url(/instalacao-banner.webp)`
  }), [])
  // render
  return (
    <S.Article>
      <section style={banner_style}>
        <h1>Instalação</h1>
      </section>
      <section>
        <h1>Instalação de Ar Condicionado</h1>
        <p>Se você está procurando por soluções eficientes para manter um ambiente confortável e agradável, você veio ao lugar certo. Nossa equipe de especialistas em ar condicionado está pronta para ajudar você a encontrar a melhor opção para atender às suas necessidades específicas.</p>
        <p>Entendemos a importância do conforto térmico e da qualidade do ar interno. Por isso, oferecemos uma ampla variedade de sistemas de ar condicionado, desde os mais tradicionais até os mais inovadores. Nossos profissionais estão atualizados com as últimas tecnologias e tendências do mercado, garantindo que você receba as soluções mais modernas e eficientes.</p>
        <p>Ao escolher um sistema de ar condicionado, é fundamental considerar vários fatores, como o tamanho do ambiente, a capacidade de resfriamento necessária e o tipo de sistema mais adequado. Nosso conhecimento e experiência nos permitem orientar você durante todo o processo de escolha, garantindo que você faça a melhor decisão para o seu espaço.</p>
        <p>Oferecemos uma ampla gama de tipos de ar condicionado para atender às diversas necessidades de nossos clientes.</p>
        <p>Nossos profissionais especializados estão prontos para auxiliar você em todas as etapas do processo de instalação. Desde a escolha do local adequado até a conexão das tubulações e a verificação do funcionamento adequado do sistema, nossa equipe garantirá uma instalação correta e segura.</p>
        <p>Nosso compromisso com a satisfação do cliente vai além da instalação inicial. Também oferecemos serviços de manutenção e suporte contínuos para garantir o desempenho ideal do seu sistema de ar condicionado ao longo do tempo.</p>
        <p>Não deixe o desconforto térmico atrapalhar o seu dia a dia. Entre em contato conosco hoje mesmo e descubra as melhores soluções de instalação de ar condicionado para o seu espaço. Nossa equipe está ansiosa para ajudar você a criar um ambiente confortável e agradável, onde você possa desfrutar de temperaturas ideais o ano todo.</p>
      </section>
    </S.Article>
  )
}
export default InstalacaoPage