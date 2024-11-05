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
      <S.Section1>

      </S.Section1>
    </article>
  )
}
export default Landpage