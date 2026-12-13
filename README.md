# DG Ferreira

Portfólio publicado em [douglas-ferreira.vercel.app](https://douglas-ferreira.vercel.app/). O repositório contém as cópias para web e o gerador estático. Os originais permanecem no Drive.

## Desenvolvimento

Use Node.js 22 ou superior. Não há pacotes de execução para instalar.

- `npm run dev` gera os arquivos e abre um servidor em http://127.0.0.1:4174 com suporte a requisições parciais de vídeo.
- `npm run build` atualiza a pasta local dist. Recarregue o navegador após cada alteração.
- `npm test` recompila e verifica links, mídias, schema, títulos, descrições e sitemap.

## Edição

Em `content.mjs`, edite os contatos, os filmes na ordem da galeria, as marcações de legenda e os serviços. Ao trocar a ordem dos filmes, atualize os índices dos destaques em build.mjs e dos serviços. A ordem dos logos segue os arquivos marca-0 até marca-9 em public/media.

Cada filme tem um MP4 H.264/AAC com faststart, pôster WebP, miniatura -sm.webp, versão vertical -xs.webp quando aplicável e imagem JPEG para compartilhamento. A abertura usa loops sem áudio. Mantenha o enquadramento do produto ao preparar o recorte móvel. As faixas WebVTT são geradas a partir dos dados do filme. A fonte Archivo é servida localmente sob licença OFL.

## Produção

O GitHub envia a branch master à Vercel. O comando de build e a saída dist estão definidos em vercel.json. Nenhum segredo é necessário. SITE_URL permite alterar a origem dos links absolutos. VIDEO_UPLOAD_DATE usa a data de disponibilização destas cópias no site, em formato ISO. Novas produções com datas distintas devem receber a data individual no objeto de cada filme. Os previews da Vercel ficam com noindex.

A referência portfolio-2026-09 conserva o código do site anterior. Mantenha em pastas externas ao repositório os originais e as planilhas de curadoria. Para monitorar consumo, acompanhe a transferência de dados no painel da Vercel, sobretudo após campanhas. Caso o tráfego cresça, os MP4 podem migrar para armazenamento com suporte a requisições HTTP Range. Atualize nessa ocasião os caminhos de mídia em build.mjs e public/app.js.
