import { NextPage } from 'next'
import * as S from 'styles/landpage'

const Landpage: NextPage = () => {
  return (
    <article>
      <S.Section0>
        <S.Section0Left>
          <h1>Ar Condicionado</h1>
          <h2>Soluções completas em Climatização</h2>
          <p>Oferecemos serviços completos da instalação à manutenção.</p>
        </S.Section0Left>
        <S.Section0Right>
          <h2>Especialista em:</h2>
          <S.Section0RightItem>
            <img src="/instalacao-ar-condicionado.png" width="128px" height="128px" />
            <S.Section0RightItemInfo>
              <h3>Instalação</h3>
              <p>Planejamento e Elaboração</p>
            </S.Section0RightItemInfo>
          </S.Section0RightItem>
          <S.Section0RightItem>
            <img src="/limpeza-ar-condicionado.png" width="128px" height="128px" />
            <S.Section0RightItemInfo>
              <h3>Limpeza</h3>
              <p>Técnicos altamente capacitados</p>
            </S.Section0RightItemInfo>
          </S.Section0RightItem>
          <S.Section0RightItem>
            <img src="/manutencao-de-ar-condicionado.png" width="128px" height="128px" />
            <S.Section0RightItemInfo>
              <h3>Manutenção</h3>
              <p>Preventiva ou Corretiva</p>
            </S.Section0RightItemInfo>
          </S.Section0RightItem>
          <S.Section0RightItem>
            <img src="/laudo-pmoc-ar-condicionado.png" width="128px" height="128px" />
            <S.Section0RightItemInfo>
              <h3>Laudo PMOC</h3>
              <p>Plano de manutenção, operação e controle</p>
            </S.Section0RightItemInfo>
          </S.Section0RightItem>
        </S.Section0Right>
      </S.Section0>
      <S.Hr />
      <S.Section1>
        <S.Section1Left>
          <img src="/section-1-climatizacao.jpg" width="933px" height="1400px" />
        </S.Section1Left>
        <S.Section1Right>
          <h1>CLIMATIZAÇÃO DE ALTA QUALIDADE</h1>
          <S.Section1RightColumns>
            <S.Section1RightColumn>
              <h2>Porque a Águia Climatização merece ser a sua empresa de ar condicionado?</h2>
              <p>Quem busca por uma empresa de ar condicionado deseja conforto e segurança para seu negócio ou residência, sem prejudicar o meio ambiente. É por isso que a empresa contratada deve estar de acordo com os rígidos padrões regulamentares do setor.</p>
              <p>A Águia Climatização, além de estar atenta ao atendimento de todas as exigências, tem outra preocupação, que é seu maior diferencial: zelar pela transparência e o contato personalizado com os clientes.</p>
              <p>Trabalhamos com equipamentos dos tipos: split, teto, cassete, dutado, chiller e fan-coil em todos os modelos e capacidades.</p>
            </S.Section1RightColumn>
            <S.Section1RightColumn>
              <h2>Infraestrutura para ar condicionado</h2>
              <p>Além de realizar instalação, manutenção e limpeza, a Águia Climatização é a empresa de ar condicionado que, deixa a infraestrutura de instalação pronta para o momento conveniente. Se você está construindo ou reformando e quer deixar sua casa ou negócio prontos para receber os equipamentos e sistemas de ar condicionado, conte conosco.</p>
            </S.Section1RightColumn>
          </S.Section1RightColumns>
        </S.Section1Right>
      </S.Section1>
    </article>
  )
}
export default Landpage