import { useEffect, useRef, useState } from 'react'
import { useTema } from '../tema/contexto'
import { MUSICAS } from '../config/musicas'

export function useMusica() {
  const { tema } = useTema()
  const faixas = MUSICAS[tema] ?? []

  const audioRef = useRef(null)
  if (!audioRef.current) audioRef.current = new Audio()

  const [indice, setIndice] = useState(0)
  const [volume, setVolume] = useState(0.5)
  const [tocando, setTocando] = useState(false)

  // 1) Ao trocar de tema, volta para a primeira faixa
  useEffect(() => {
    setIndice(0)
  }, [tema])

  // 2) Carrega a faixa certa (e toca, se já estava tocando)
  useEffect(() => {
    const audio = audioRef.current
    const faixa = faixas[indice] ?? faixas[0]
    if (!faixa) return
    audio.src = faixa.src
    audio.loop = faixas.length === 1
    if (tocando) audio.play().catch(() => {})
  }, [tema, indice])

  // 3) TODO: aplicar o volume no audio quando `volume` mudar
  useEffect(() => {
    const audio = audioRef.current
    audio.volume = volume
  }, [volume])
  // 4) TODO: tocar/pausar quando `tocando` mudar
  useEffect(() => {
    const audio = audioRef.current
    if (tocando) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [tocando])
  // 5) Limpeza: pausar se o componente sair da tela
  useEffect(() => {
    const audio = audioRef.current
    return () => audio.pause()
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    const aoTerminar = () => {
        // TODO: vá para a próxima faixa; se estava na última, volte para a 0
        setIndice((i) => (i + 1) % faixas.length)
    }
    audio.addEventListener('ended', aoTerminar)
    return () => audio.removeEventListener('ended', aoTerminar)
    }, [faixas.length])

    useEffect(() => {
    const iniciar = () => {
        setTocando(true)
        // TODO: remover os listeners aqui, para rodar só uma vez
        window.removeEventListener('pointerdown', iniciar)
        window.removeEventListener('keydown', iniciar)
    }
    window.addEventListener('pointerdown', iniciar)
    window.addEventListener('keydown', iniciar)
    return () => {
        window.removeEventListener('pointerdown', iniciar)
        window.removeEventListener('keydown', iniciar)
    }
    }, [])

  function escolherFaixa(i) {
    setIndice(i)
    setTocando(true)
  }

  return { faixas, indice, volume, setVolume, tocando, setTocando, escolherFaixa }
}