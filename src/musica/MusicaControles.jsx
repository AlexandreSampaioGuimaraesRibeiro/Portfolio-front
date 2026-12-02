import { useEffect } from 'react'
import { ActionIcon, Popover, Slider, Kbd } from '@mantine/core'
import { IconVolume, IconMusic } from '@tabler/icons-react'
import { useMusica } from '../hooks/useMusica'
import './MusicaControles.css'
import { useIdioma } from '../idioma/contexto'

export default function MusicaControles() {
  const { faixas, indice, volume, setVolume, escolherFaixa } = useMusica()
  const { t } = useIdioma()
  // TODO: teclas 1 a 9 escolhem a faixa (mesmo padrão do AlternarTema)
  useEffect(() => {
    const aoTeclar = (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
        if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return
        const numero = parseInt(e.key, 10)
        if (numero >= 1 && numero <= faixas.length) {
          escolherFaixa(numero - 1)
        }
      // 1) ignore se tiver ctrl/meta/alt ou se estiver digitando num campo
      // 2) converta e.key em número e veja se existe uma faixa com esse número
      // 3) se existir, chame escolherFaixa(numero - 1)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [faixas, escolherFaixa])

  return (
    <div className="musica-controles">
      {/* Botão de volume */}
      <Popover position="top" withArrow>
        <Popover.Target>
          <ActionIcon variant="subtle" aria-label={t('musica.volume')}>
            <IconVolume size={18} />
          </ActionIcon>
        </Popover.Target>
        <Popover.Dropdown>
          <Slider
            w={120}
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={setVolume}
            label={null}
          />
        </Popover.Dropdown>
      </Popover>

      {/* Botão de faixas */}
      <Popover position="top" withArrow>
        <Popover.Target>
          <ActionIcon variant="subtle" aria-label={t('musica.trocar')}>
            <IconMusic size={18} />
          </ActionIcon>
        </Popover.Target>
        <Popover.Dropdown>
          {/* TODO: um botão por faixa, mostrando o número (i + 1),
              destacando o ativo (i === indice) e chamando escolherFaixa(i) */}
            {faixas.map((faixa, i) => (
            <ActionIcon
                key={faixa.src}
                variant={i === indice ? 'filled' : 'subtle'}
                aria-label={t('musica.faixa') + ` ${i + 1}: ${faixa.titulo}`}
                aria-pressed={i === indice}
                title={faixa.titulo}
                onClick={() => escolherFaixa(i)}>
                <Kbd>{i + 1}</Kbd>
            </ActionIcon>
            ))}
        </Popover.Dropdown>
      </Popover>
    </div>
  )
}