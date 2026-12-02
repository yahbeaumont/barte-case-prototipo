# Notas de execução — case Barte

## Entregas
1. Site React/Vite em `/home/ubuntu/bartecase` (projeto web `wdp_5e721c4d3ac20541ad360bed`, preview porta 3000, dev command `npm run dev`).
2. Deck pptx no Slides: project_id `barte-ai-services-escalar-a-entr-mx6e8gau-63912ea6`, dir `/home/ubuntu/manus-slides/barte-ai-services-escalar-a-entr-mx6e8gau-63912ea6`.
   Slides registrados (ordem): tese, diagnostico, capp, blueprint, auditoria, builders, composicao, premissas_defesa.

## Design tokens do deck (brief)
primary #2C3E50 · body-text #1A1A1A · secondary-text #5A6978 · background #F9F6F0 · surface #F1EFE9 · accent #4A7496 · accent-text #476F8F · divider #D6D2C9
Fontes: Lora (display 72 / heading 40), Source Sans 3 (body 24 / data 30 / caption 15). Cantos 0px. Linha de acento 1px sob o título. Rodapé: numeração à esquerda, "estimativas sujeitas a validação" à direita.

## Imagens geradas (usar 1 por frame)
- capa 16:9: /home/ubuntu/manus-slides/barte-ai-services-escalar-a-entr-mx6e8gau-63912ea6/assets/generated/cover-workbench-d489cbbf355d.webp (calmo à esquerda)
- diagnóstico 4:5: .../diagnostic-analysis-7b1ed323ed2c.webp
- capp 1:1: .../capp-paper-dashboard-26cd6aec08aa.webp
- blueprint 2:3: .../blueprint-process-paper-b48f048eedeb.webp
- auditoria 4:1: .../audit-workspace-strip-d8032330ce1a.webp
- builders 4:3: .../builder-shadow-720348078a34.webp, builder-pair-b1e1c21f8370.webp, builder-own-e4ffb00452bf.webp
- composição 1:4: .../modular-maquette-strip-ecda1b44d7d7.webp
- premissas 2:3: .../assumptions-meeting-e675b1b69a1e.webp

## Frames (brief)
tese cover-full-bleed (overlay) 0,0,1280x720; texto 140,108 largura ~560 no lado esquerdo.
diagnostico inset@right 748,65,472x590; texto 60,120,600x535.
capp hero-circle@right 700,120,480x480; texto 80,220,560x380.
blueprint side@right 800,0,480x720; texto 60,120,680x544.
auditoria strip-top 0,0,1280x320; título 60,352 largura 700; texto 840,430 largura 380.
builders cards-3 (3 itens) 60,217,360x270 / 460,217 / 860,217; título 60,60; legendas 60/460/860, y=517, largura 360.
composicao strip-side@left 0,0,180x720; título 240,60.
premissas_defesa inset-narrow@right 880,150,340x510; título 60,60; texto 60,150,780x510.

## Números do material (citados, hipóteses)
CAPP ~R$41k → meta R$12k em 12 meses. 240h/deploy, R$171/h, 65% redução → 85h. TTV 30-45 → 5-8 dias. 6 squads: 144 → 432 deploys/ano.
P1 invest R$132k, retorno ~R$1,2M, payback ~6 sem.
P2 add-on R$6k/mês, 15 contas, ARR R$1,08M a 85%, invest R$180k, retrabalho 20%→5% a R$25k.
P3 rampa 90→35 dias, R$38,5k/Builder, 24 contratações → R$550k realizado, invest R$70k.
Total citado: R$382k invest, R$2,83M retorno, payback ~8 sem.
Diagnóstico: 14 vagas (7 tech), 96% querem / 14% confiam / 97% supervisão; Buser 30h→seg (94,8% auto, 99,3% acurácia); Sallve 20→5 dias; Comp R$970k.

## Reconciliações (usadas no site e na página 8)
1. CAPP: 41k = só custo de squad (240×171). Definição declarada (+retrabalho+infra) = 47.240 → 16.814. 12k exigiria ~56h.
2. Blueprint: 60 deploys × 156h × 171 = R$1,60M; citado 1,2M implica R$128/h.
3. Auditoria: 9 incidentes × 25k = R$225k; citado 300k.
4. Total 2,83M mistura economia de mão de obra + ARR bruto + rampa; comparável = 1,60M + 0,918M + 0,554M − 0,382M ≈ R$2,69M (muda com premissas).
5. FAQ anuncia 15 objeções, lista 18.

## Modelo financeiro (site)
Defaults em src/lib/finance.ts: horas 240, hora 171, redução 65%, 60 deploys, retrabalho 20%→5% a 25k, infra 1.200, preço 120k, add-on 6k×15, margem 85%, suíte 6k, invest 132k/90k/70k, rampa 90→35, 24 contratações, R$700/dia, realização 60%, meta 12k.
Harness: 360 lançamentos, 300 match, 28 date_shift, 12 duplicate, 8 wrong_supplier, 6 tax, 4 amount, 2 beneficiary; gate precisão ≥99%, recall ≥90%, cobertura ≥80%, risco ≤15k.

## Pendências
- Escrever design.xml e as 8 páginas XML do deck; present; checkpoint do site; publicar? (auto_publish=false → não publicar sem pedir).
- Remover `dist/` do git (build artifact) ou ignorar.
