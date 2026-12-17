# WS LESSONIA 2026 — ITA | LabGeo & LabGE

Site estático limpo (**zero-build**: HTML5, CSS3 e JavaScript puro, sem dependências externas de runtime) nas cores institucionais do **ITA / LabGeo** (`#004586`, `#eef6fc`, `#f4f6f9`, `#333333`), com banner de imagem SAR Banda-X CSI ([assets/banner-sar.jpg](assets/banner-sar.jpg)) e animação discreta em canvas de satélites SAR em formação **TANDEM** (`js/tandem-bg.js`) para o **WS LESSONIA 2026** (**18 de dezembro, 08:30 – 11:45 BRT**, apresentações em inglês, formato híbrido: Presencial no ITA + Google Meet).

---

## O que está incluído

- **Identidade visual ITA / LabGeo + TANDEM SAR**: cartões brancos translúcidos com destaque em azul institucional (`#004586`), banner oficial SAR CSI (`assets/banner-sar.jpg`), formação TANDEM discreta ao fundo (`js/tandem-bg.js`) e rodapé escuro (`#333333`).
- **Programação interativa (`08:30 – 11:45 BRT`)** (`js/schedule.js`):
  - 9 palestras técnicas de 15 minutos (`LabGeo`: Bruna, Ezequiel, Kaian, Aluizio e Leon; `LabGE`: Maj. Rodolfo, Dr. Paulo e Prof. Renato Machado; e aplicação agrícola com MSc. Tânia Hoffmann), intervalo de 20 minutos, 15 minutos de Discussão Geral, além de Abertura e Encerramento com Prof. Eduardo Arraut (LabGeo) e Prof. Renato Machado (LabGE);
  - Avatares e modal interativo com as fotos dos palestrantes em `assets/speakers/*.png` (suporte a foto única e dupla na Abertura/Encerramento), links Lattes CV, resumo completo multiparágrafo, palavras-chave e navegação Anterior/Próxima;
  - Atalho direto para adicionar ao **Google Calendar**;
  - Detecção automática de fuso horário local quando diferente de Brasília (`BRT / UTC-3`).
- **Bilíngue (`PT` / `EN`)** persistido em `localStorage`.
- **Participação híbrida (`#participar`)**: Presencial (Auditório Armel Picquenard — ITA + Google Maps / Waze) e Online via Google Meet (link enviado mediante seleção de participação online no formulário de inscrição).

---

## Como Atualizar para a Edição Oficial

Todo o conteúdo editável fica centralizado em **`data/workshop-data.js`** (procure os comentários `// <--- ATUALIZE AQUI`):

1. **Data, edição e links (`event` em `data/workshop-data.js`)**:
   - Ajuste `edition`, `dateISO` e `endISO`.
   - Defina `isDraft: false` quando fotos e resumos finais estiverem confirmados.
   - Cole ou atualize a URL do **Google Forms** em `registrationUrl` e o link da sala em `meetUrl` se necessário.
2. **Palestrantes, fotos e resumos (`schedule` em `data/workshop-data.js`)**:
   - As fotos dos palestrantes ficam em **`assets/speakers/`** (`bruna.png`, `rodolfo.png`, `paulo.png`, `ezequiel.png`, `kaian.png`, `aluizio.png`, `leon.png`, `arraut.png`, `renato.png`) e são referenciadas via `photoUrl` ou `photoUrls` (lista para abertura/encerramento). Enquanto estiver vazio `""`, o modal exibe automaticamente um monograma estilizado.
   - Atualize `abstract` (use `\n\n` para separar parágrafos), defina `abstractIsPlaceholder: false`, adicione `slidesUrl` após o evento e ajuste `lattesLinks`.

---

## Como Testar Localmente e Publicar no GitHub Pages

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`. Para publicar no GitHub Pages, mantenha o workflow **`.github/workflows/static.yml`** ativo (*Settings → Pages → Source: GitHub Actions*).
