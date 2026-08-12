import React from 'react';
import LatentBottleneckSimulator from '../components/interactive/LatentBottleneckSimulator';
import DenseVsConvAutoencoder from '../components/interactive/DenseVsConvAutoencoder';
import LatentSpaceVisualizer from '../components/interactive/LatentSpaceVisualizer';
import AnomalyThresholdSimulator from '../components/interactive/AnomalyThresholdSimulator';
import AutoencoderQuizWidget from '../components/interactive/AutoencoderQuizWidget';
import { SupervisedDiagram, AutoencoderFunnelDiagram } from '../components/interactive/SupervisedVsAutoencoderDiagrams';
import { AutoencoderTripartiteFunnel } from '../components/interactive/AutoencoderTripartiteFunnel';
import { EffectiveCompressionDiagram, OverparametrizedDiagram } from '../components/interactive/BottleneckComparisonDiagrams';
import { ConvTransposeDiagram, InterpolationConvDiagram } from '../components/interactive/UpsamplingComparisonDiagrams';
import { LatentRepresentationStepsDiagram } from '../components/interactive/LatentRepresentationStepsDiagram';
import { AnomalyDetectionStepsDiagram } from '../components/interactive/AnomalyDetectionStepsDiagram';
import { NaiveThresholdDiagram, RobustThresholdDiagram } from '../components/interactive/ThresholdSelectionComparisonDiagrams';
import { ClinicalWorkflowStepsDiagram } from '../components/interactive/ClinicalWorkflowStepsDiagram';

export const slidesData = [
  {
    id: 1,
    type: 'title',
    title: 'Autoencoders Convolucionais & Aprendizado de Representações',
    subtitle: 'Compressão Latente, Reconstrução de Imagens e Detecção de Anomalias sem Supervisão',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas e Visão Computacional • Instituto Infnet',
    notes: `Olá a todos! Sejam muito bem-vindos à nossa Aula 06 do curso de Redes Neurais Profundas e Visão Computacional. Nas aulas anteriores, exploramos a classificação de imagens com redes convolucionais supervisionadas, onde tínhamos um rótulo para cada imagem. Hoje daremos um passo fundamental no universo do aprendizado não-supervisionado e auto-supervisionado: vamos estudar os Autoencoders (ou Codificadores Automáticos). Veremos como ensinar uma rede neural a comprimir dados em uma representação essencial e reconstruí-los, abrindo portas para tarefas avançadas como remoção de ruídos, visualização de espaços latentes e detecção de anomalias.`
  },
  {
    id: 2,
    type: 'comparison',
    title: 'O Paradigma da Reconstrução e Aprendizado Auto-Supervisionado',
    subtitle: 'Quando a imagem de entrada (X) é o seu próprio alvo (Y)',
    cardLeft: {
      badge: 'Supervisionado Tradicional',
      title: 'Classificação com Rótulos',
      visual: <SupervisedDiagram />,
      bullets: [
        'Entrada: Imagem X (ex: 28x28 pixels).',
        'Alvo: Rótulo Y (ex: Classe "Gato" ou "0..9").',
        'Objetivo: Minimizar perda de classificação (Cross-Entropy).',
        'Dependência: Requer dataset com rótulos manuais custosos.'
      ]
    },
    cardRight: {
      badge: 'Auto-Supervisionado / Autoencoder',
      title: 'Reconstrução de Sinal X ➔ X̂',
      visual: <AutoencoderFunnelDiagram />,
      bullets: [
        'Entrada: Imagem X (ex: 28x28 pixels).',
        'Alvo: A própria imagem de entrada X.',
        'Objetivo: Minimizar perda de reconstrução f(X) = X̂ (MSE Loss).',
        'Mágica: Força o dado a passar por um gargalo comprimido.'
      ]
    },
    notes: `Tradicionalmente, no aprendizado supervisionado, fornecemos uma entrada X e um alvo Y, como o rótulo da classe. Mas o que acontece se o nosso próprio alvo for a entrada X? É essa a ideia do Autoencoder! Treinamos a rede neural para calcular uma função f(X) = X̂, onde X̂ deve ser o mais próximo possível do X original. A mágica não está em simplesmente copiar a imagem, mas em forçar essa imagem a passar por um 'funil' de informação. Com isso, a rede é obrigada a aprender as características estruturais mais importantes dos dados.`
  },
  {
    id: 3,
    type: 'roadmap',
    title: 'Arquitetura Tripartida do Autoencoder',
    subtitle: 'Encoder ➔ Bottleneck (Espaço Latente Z) ➔ Decoder',
    visual: <AutoencoderTripartiteFunnel />,
    steps: [
      { num: '1', title: 'Input X', desc: 'Sinal/Imagem original de alta dimensão espacial (ex: 1x64x64 = 4.096 valores).' },
      { num: '2', title: 'Encoder', desc: 'Camadas convolucionais de redução de resolução que extraem atributos densos.' },
      { num: '3', title: 'Bottleneck (Z)', desc: 'Gargalo de dimensão reduzida (ex: Z = 32). Espaço latente comprimido.' },
      { num: '4', title: 'Decoder', desc: 'Camadas de upsampling e reconstrução que expandem Z de volta ao formato original.' },
      { num: '5', title: 'Output X̂', desc: 'Imagem reconstruída avaliada pixel a pixel contra X via MSE Loss.' }
    ],
    notes: `Todo Autoencoder é composto por três blocos principais. Primeiro, the Encoder (Codificador), que recebe a entrada de alta dimensão e reduz sua resolução espacial gradativamente. No meio, temos o Bottleneck (Gargalo ou Espaço Latente Z), que é o ponto de menor dimensão da rede. Por fim, o Decoder (Decodificador) pega esse vetor comprimido Z e faz o caminho inverso, reconstruindo a imagem na sua dimensão original. O objetivo de treino é minimizar a perda de reconstrução, como o Erro Quadrático Médio (MSE) pixel a pixel.`
  },
  {
    id: 4,
    type: 'comparison',
    title: 'O Papel Crítico do Gargalo (Bottleneck)',
    subtitle: 'Razão de compressão e o risco de superdimensionamento (Z > input)',
    cardLeft: {
      badge: 'Gargalo Efetivo (Z << Input)',
      title: 'Compressão e Abstração',
      visual: <EffectiveCompressionDiagram />,
      bullets: [
        'Razão de compressão alta (ex: 4096 ➔ 128 = 32:1).',
        'Força a rede a descartar ruído e detalhes genéricos.',
        'Aprende a representação semântica e esqueleto dos dados.',
        'Base para detecção de anomalias efetiva.'
      ]
    },
    cardRight: {
      badge: 'Sobredimensionado (Z >= Input)',
      title: 'Superdimensionamento & Regulação',
      visual: <OverparametrizedDiagram />,
      bullets: [
        'Risco Sem Regulação: Cópia cega (função identidade sem aprendizado).',
        '💡 Sparse Autoencoders: Z > Input + Penalidade L1/KL força poucas ativações (ex: modelo bio-inspirado do córtex visual V1).',
        '💡 Denoising Autoencoders: Ruído injetado impede cópia mesmo com Z amplo.',
        'Vantagem: Dicionário rico de atributos de alta dimensão para classificadores.'
      ]
    },
    notes: `O coração do Autoencoder tradicional é a restrição de capacidade no Bottleneck (Z << Input) para forçar compressão e abstração. No entanto, o caso sobredimensionado (Z >= Input) possui aplicações práticas cruciais! Sem restrições, a rede age como uma função identidade decorando os pixels. Mas quando adicionamos REGULAÇÃO — como penalidades de esparsidade L1 (Sparse Autoencoders) ou injeção de ruído (Denoising Autoencoders) —, um espaço latente expansivo permite aprender dicionários ricos e super-completos de atributos, imitando o processamento do córtex visual primário (V1) e facilitando tarefas de classificação downstream.`
  },
  {
    id: 5,
    type: 'custom',
    title: 'Simulador 1: Dimensão do Bottleneck e Qualidade Visual',
    subtitle: 'Ajuste a dimensão do vetor latente Z e observe a taxa de compressão',
    component: <LatentBottleneckSimulator />,
    notes: `Vamos testar esse conceito na prática com o nosso primeiro simulador interativo! Aqui vocês podem ajustar a dimensão do vetor latente Z usando a barra deslizante. Observem o que acontece com a taxa de compressão e com a qualidade da imagem reconstruída. Se a dimensão for extremamente pequena (ex: 2 variáveis), a imagem fica embaçada porque perdemos informação detalhada. Se for adequada (ex: 32 a 128), mantemos a estrutura nítida. Se for superdimensionada, a compressão cai para zero e o modelo memoriza tudo.`
  },
  {
    id: 6,
    type: 'comparison',
    title: 'Limitações do Autoencoder Denso (MLP) para Imagens',
    subtitle: 'Por que camadas lineares falham em tarefas visuais complexas?',
    cardLeft: {
      badge: 'Autoencoder Denso (MLP)',
      title: 'Estrutura com Flattening 1D',
      bullets: [
        'Converte imagem 2D em vetor 1D plano.',
        'Destrói vizinhança espacial entre pixels adjacentes.',
        'Primeira camada linear exige milhões de parâmetros.',
        'Alta propensão a overfitting em imagens médias/grandes.'
      ]
    },
    cardRight: {
      badge: 'Solução Convolucional',
      title: 'Preservação de Matriz 2D',
      bullets: [
        'Opera sobre tensores (C, H, W) mantendo a topologia.',
        'Filtros locais extraem bordas, cantos e texturas.',
        'Compartilhamento de pesos economiza 90%+ dos parâmetros.',
        'Escala perfeitamente para imagens de alta resolução.'
      ]
    },
    notes: `Podemos construir um Autoencoder simples usando apenas camadas totalmente conectadas (nn.Linear). No entanto, como já aprendemos na aula de CNNs, estirar uma imagem 2D em um vetor 1D (Flatten) destrói a vizinhança espacial dos pixels. Além disso, Autoencoders Densos para imagens grandes exigem milhões de parâmetros na primeira camada linear, gerando um custo computacional absurdo e alta tendência a overfitting. Para dados visuais, precisamos de operações convolucionais!`
  },
  {
    id: 7,
    type: 'roadmap',
    title: 'Autoencoders Convolucionais: Downsampling no Encoder',
    subtitle: 'Como o Encoder reduz a resolução espacial (H, W) mantendo feições',
    steps: [
      { num: '1', title: 'Input (C, H, W)', desc: 'Matriz visual 2D de entrada (ex: 1x28x28 ou 3x64x64).' },
      { num: '2', title: 'nn.Conv2d', desc: 'Extração de mapas de características com kernels 3x3 ou 5x5.' },
      { num: '3', title: 'Stride / MaxPool', desc: 'Redução espacial (downsampling) pela metade a cada bloco (ex: 64 ➔ 32 ➔ 16).' },
      { num: '4', title: 'Canais Expandidos', desc: 'Aumento da profundidade de filtros (ex: 16 ➔ 32 ➔ 64 ➔ 128 canais).' },
      { num: '5', title: 'Vetor Z Latente', desc: 'Flatten final para projeção densa no espaço latente Z.' }
    ],
    notes: `No ConvAutoencoder, substituímos as camadas lineares por operações de convolução. No Encoder, utilizamos nn.Conv2d acompanhado de nn.MaxPool2d ou convoluções com stride=2. Em vez de destruir a matriz da imagem, reduzimos gradativamente a resolução espacial (H, W) enquanto aumentamos a profundidade de canais de atributos (C). Isso preserva as relações topológicas locais entre pixels vizinhos.`
  },
  {
    id: 8,
    type: 'comparison',
    title: 'Upsampling no Decoder: ConvTranspose2d vs. Upsample + Conv2d',
    subtitle: 'Técnicas de expansão espacial e mitigação de artefatos visuais',
    cardLeft: {
      badge: 'nn.ConvTranspose2d',
      title: 'Convolução Transposta',
      visual: <ConvTransposeDiagram />,
      bullets: [
        'Aprende filtros editáveis de expansão de resolução.',
        'Insere zeros entre pixels e aplica convolução.',
        'Altamente expressiva e totalmente treinável.',
        '⚠️ Pode gerar artefatos visuais ("checkerboard patterns").'
      ]
    },
    cardRight: {
      badge: 'nn.Upsample + nn.Conv2d',
      title: 'Interpolação + Convolução',
      visual: <InterpolationConvDiagram />,
      bullets: [
        'Interpolação bilinear / nearest neighbor fixa para dobrar (H, W).',
        'Seguida de nn.Conv2d para suavizar a reconstrução.',
        'Evita padrões de "tabuleiro de xadrez" nas imagens.',
        'Muito estável no treinamento prático em PyTorch.'
      ]
    },
    notes: `Quando chegamos ao Decoder, precisamos realizar o caminho inverso: aumentar a resolução espacial de volta ao tamanho original (C, H, W). Para isso, temos duas abordagens principais no PyTorch: o uso de nn.ConvTranspose2d (também chamada de convolução transposta ou deconvolução), que aprende filtros editáveis de expansão espacial, ou a combinação de nn.Upsample (interpolação bilinear/nearest) seguida de uma nn.Conv2d padrão. A combinação de Upsample + Conv2d costuma evitar artefatos visuais conhecidos como padrões de 'tabuleiro de xadrez' (checkerboard artifacts).`
  },
  {
    id: 9,
    type: 'custom',
    title: 'Simulador 2: Denso (MLP) vs. Convolucional (Conv2D)',
    subtitle: 'Compare contagem de parâmetros, eficiência e retenção espacial',
    component: <DenseVsConvAutoencoder />,
    notes: `No nosso segundo simulador, comparamos lado a lado a arquitetura Densa com a Convolucional. Vejam a diferença dramática na contagem total de parâmetros e na capacidade de retenção espacial. A arquitetura convolucional consegue uma reconstrução muito mais nítida com uma fração dos parâmetros de um modelo denso equivalentes.`
  },
  {
    id: 10,
    type: 'roadmap',
    title: 'Aprendizado de Representações no Espaço Latente',
    subtitle: 'Organização autônoma de padrões sem o uso de rótulos',
    visual: <LatentRepresentationStepsDiagram />,
    steps: [
      { num: '1', title: 'Imagens Brutas', desc: 'Milhares de imagens de treino sem nenhum rótulo supervisionado.' },
      { num: '2', title: 'Treino de Reconstrução', desc: 'Rede ajusta pesos apenas minimizando a perda de reconstrução MSE.' },
      { num: '3', title: 'Compressão Z', desc: 'Rede mapeia cada imagem em um ponto no espaço vetorial Z.' },
      { num: '4', title: 'Clusters Autônomos', desc: 'Instâncias com feições similares são agrupadas próximas em Z.' },
      { num: '5', title: 'Generalização', desc: 'Espaço latente contínuo e estruturado semânticamente.' }
    ],
    notes: `Uma das propriedades mais incríveis dos Autoencoders é que o espaço latente Z se torna um mapa compacto do domínio dos dados. Sem receber nenhum rótulo durante o treinamento, o modelo organiza autonomamente instâncias semelhantes próximas umas das outras no espaço multidimensional. Por exemplo, no dataset MNIST, dígitos '1' ficam agrupados em uma região do espaço latente, enquanto dígitos '8' ou '0' ocupam outras regiões.`
  },
  {
    id: 11,
    type: 'comparison',
    title: 'Visualizando o Espaço Latente: PCA vs. t-SNE',
    subtitle: 'Projetando vetores de 32 ou 64 dimensões em gráficos 2D compreensíveis',
    cardLeft: {
      badge: 'PCA (Análise de Componentes Principais)',
      title: 'Redução Linear',
      bullets: [
        'Projeta os dados na direção de máxima variância.',
        'Computacionalmente extremamente rápido.',
        'Preserva distâncias globais entre amostras.',
        'Limitação: não captura relações não-lineares complexas.'
      ]
    },
    cardRight: {
      badge: 't-SNE (t-Distributed Stochastic Neighbor)',
      title: 'Redução Não-Linear',
      bullets: [
        'Converte distâncias em probabilidades de vizinhança.',
        'Preserva a estrutura local de agrupamentos (clusters).',
        'Excelente para revelar subgrupos visuais no espaço latente.',
        'Perfeito para inspeção de qualidade de Autoencoders.'
      ]
    },
    notes: `Como o nosso vetor latente Z costuma ter 32, 64 ou 128 dimensões, não conseguimos visualizá-lo diretamente com nossos olhos humanos. É aqui que entram técnicas de redução de dimensionalidade como PCA (Análise de Componentes Principais) ou t-SNE (t-Distributed Stochastic Neighbor Embedding). Aplicando t-SNE sobre os vetores latentes extraídos do modelo, conseguimos projetá-los em um gráfico 2D e inspecionar visualmente como a rede aprendeu a separar os padrões.`
  },
  {
    id: 12,
    type: 'custom',
    title: 'Simulador 3: Inspeção Interativa do Espaço Latente (t-SNE 2D)',
    subtitle: 'Observe a formação de clusters de dígitos variando a dimensão do Bottleneck',
    component: <LatentSpaceVisualizer />,
    notes: `Utilizem este terceiro simulador para explorar uma projeção t-SNE do espaço latente. Vocês podem alternar o tamanho do Bottleneck do modelo. Observem que quando o gargalo é bem dimensionado, as classes de dígitos formam clusters bem separados e limpos. Se reduzirmos demais o gargalo, os clusters começam a se sobrepor; se aumentarmos demais, os pontos ficam dispersos e desorganizados.`
  },
  {
    id: 13,
    type: 'roadmap',
    title: 'Detecção de Anomalias sem Supervisão',
    subtitle: 'Como detectar falhas e anomalias sem possuir exemplos prévios de defeito',
    visual: <AnomalyDetectionStepsDiagram />,
    steps: [
      { num: '1', title: 'Treino Apenas com Normais', desc: 'Autoencoder é treinado exclusivamente com dados normais/saudáveis.' },
      { num: '2', title: 'Aprendizado do Manifold', desc: 'A rede aprende a reconstruir perfeitamente o padrão normal.' },
      { num: '3', title: 'Amostra Anômala', desc: 'Uma amostra defeituosa / anômala é apresentada na entrada X.' },
      { num: '4', title: 'Falha de Reconstrução', desc: 'Rede tenta reconstruir a anomalia usando padrões normais e falha.' },
      { num: '5', title: 'Alarme por MSE Alto', desc: 'Erro Quadrático Médio (MSE) dispara acima do threshold definido.' }
    ],
    notes: `Agora vamos conectar o aprendizado de representações a uma das aplicações industriais e médicas mais valiosas: a Detecção de Anomalias sem Supervisão. Imagine que você só possui dados de um sistema em estado normal (ex: peças de fábrica perfeitas ou exames saudáveis). Não temos exemplos prévios de todas as falhas possíveis. Qual é a estratégia? Treinamos o Autoencoder apenas com dados normais. Ele aprenderá a reconstruir perfeitamente o padrão normal.`
  },
  {
    id: 14,
    type: 'comparison',
    title: 'A Hipótese do Manifold Normal e o Erro de Reconstrução',
    subtitle: 'Por que a anomalia gera um Erro Quadrático Médio (MSE) elevado?',
    cardLeft: {
      badge: 'Amostra Normal (Conhecida)',
      title: 'Reconstrução Fiel (MSE Baixo)',
      bullets: [
        'Entrada X dentro da distribuição treinada.',
        'Vetor Z codifica a estrutura com precisão.',
        'Decoder reconstrói X̂ idêntico a X.',
        'Erro de Reconstrução MSE: Baixo (ex: 0.015).'
      ]
    },
    cardRight: {
      badge: 'Amostra Anômala (Desconhecida)',
      title: 'Falha de Reconstrução (MSE Alto)',
      bullets: [
        'Entrada X contém feições fora do manifold normal.',
        'Vetor Z tenta forçar a representação em padrão normal.',
        'Decoder reconstrói imagem sem a feição anômala.',
        'Erro de Reconstrução MSE: Alto (ex: 0.045).'
      ]
    },
    notes: `A hipótese fundamental é a seguinte: o modelo aprendeu a projeção restrita no manifold dos dados normais. Quando apresentamos uma amostra anômala (que contém um defeito, um parasita ou uma trinca que o modelo nunca viu no treino), o Autoencoder tentará reconstruí-la usando apenas os padrões normais que conhece. Resultado? Ele falhará em reconstruir a região anômala, gerando um Erro Quadrático Médio (MSE) de reconstrução significativamente mais alto!`
  },
  {
    id: 15,
    type: 'comparison',
    title: 'O Dilema da Seleção do Limiar (Threshold) de Decisão',
    subtitle: 'Threshold ingenuo (μ + 2σ) vs. Seleção Clínica Robusta',
    cardLeft: {
      badge: 'Abordagem Naive (μ + 2σ no Treino)',
      title: 'Limiar Estático no Treino',
      visual: <NaiveThresholdDiagram />,
      bullets: [
        'Calcula média e desvio padrão dos erros no treino normal.',
        'Define Threshold = μ + 2σ (assume gaussianidade).',
        '⚠️ Ignora completamente a distribuição real das anomalias.',
        'Pode resultar em baixíssimo Recall (muitos Falsos Negativos).'
      ]
    },
    cardRight: {
      badge: 'Abordagem Robusta (Validação / ROC)',
      title: 'Seleção Orientada por Recall Alvo',
      visual: <RobustThresholdDiagram />,
      bullets: [
        'Usa conjunto de validação rotulado (normais + anômalos).',
        'Plota curvas ROC e Precision-Recall.',
        'Fixa Sensibilidade alvo exigida (ex: Recall ≥ 95%).',
        'Garante segurança operacional e diagnóstica em produção.'
      ]
    },
    notes: `Como transformamos esse erro contínuo de reconstrução em uma decisão binária de 'Normal' ou 'Anômalo'? Precisamos definir um Limiar (Threshold). Uma abordagem ingênua muito comum é calcular a média e desvio padrão dos erros no conjunto de treino e definir Threshold = μ + 2σ. No entanto, essa abordagem ignora a distribuição real dos dados anômalos e assume falsamente uma distribuição gaussiana simétrica do erro.`
  },
  {
    id: 16,
    type: 'roadmap',
    title: 'Workflow Clínico de Ajuste de Threshold com Curvas ROC e PR',
    subtitle: 'Como definir o ponto de corte ideal em ambientes médicos ou industriais',
    visual: <ClinicalWorkflowStepsDiagram />,
    steps: [
      { num: '1', title: 'Split de Validação', desc: 'Reservar conjunto de validação com amostras normais e anômalas rotuladas.' },
      { num: '2', title: 'Inferência de Erro', desc: 'Calcular o MSE de reconstrução para todas as amostras do conjunto de validação.' },
      { num: '3', title: 'Curva ROC & PR', desc: 'Gerar curvas de Sensibilidade (TPR) vs FPR e Precisão vs Recall.' },
      { num: '4', title: 'Definir Meta de Recall', desc: 'Fixar Sensibilidade mínima exigida (ex: Recall ≥ 95%) para mitigar Falsos Negativos.' },
      { num: '5', title: 'Travar Threshold', desc: 'Selecionar o threshold MSE exato correspondente ao Recall meta.' }
    ],
    notes: `Em cenários críticos (como diagnósticos médicos ou falhas graves de engenharia), um Falso Negativo (deixar passar uma anomalia) tem um custo altíssimo. Por isso, a seleção robusta de limiar deve ser realizada em um conjunto de validação rotulado com normais e anômalos, analisando as curvas ROC e Precision-Recall. Em vez de uma regra empírica estática, definimos o limiar com base na Sensibilidade/Recall alvo exigida pela aplicação (ex: capturar no mínimo 95% das anomalias).`
  },
  {
    id: 17,
    type: 'custom',
    title: 'Simulador 4: Erro de Reconstrução e Curva de Threshold',
    subtitle: 'Ajuste o threshold na distribuição de erros e veja a variação de Precisão e Recall',
    component: <AnomalyThresholdSimulator />,
    notes: `Neste quarto simulador, vocês podem ajustar o threshold na curva de distribuição dos erros de reconstrução de amostras normais vs. anômalas. Notem como mover o threshold altera a Precisão, o Recall e o F1-Score em tempo real. Observem o perigo de usar um threshold ingênuo de treino quando as duas distribuições possuem alguma sobreposição.`
  },
  {
    id: 18,
    type: 'roadmap',
    title: 'Roteiro Prático da Sessão de Código PyTorch',
    subtitle: 'O que vamos executar no notebook aula_06_autoencoders.ipynb',
    steps: [
      { num: '1', title: 'Setup MNIST', desc: 'Carregamento do dataset e preparação dos DataLoaders no PyTorch.' },
      { num: '2', title: 'Dense vs ConvAE', desc: 'Construção das duas classes nn.Module e comparação de parâmetros.' },
      { num: '3', title: 'Treinamento', desc: 'Loop de treino auto-supervisionado minimizando nn.MSELoss().' },
      { num: '4', title: 't-SNE 2D', desc: 'Extração do vetor latente Z e visualização de clusters com sklearn.' },
      { num: '5', title: 'Pipeline Anomalias', desc: 'Filtragem por classe normal, calculo de MSE e plotagem de curva ROC-AUC.' }
    ],
    notes: `Na nossa prática no Jupyter Notebook, vamos implementar do zero com PyTorch:
1. Um Autoencoder Denso simples e um Autoencoder Convolucional completo.
2. O loop de treinamento auto-supervisionado minimizando nn.MSELoss().
3. A extração dos vetores latentes e visualização com sklearn.manifold.TSNE.
4. Um pipeline de detecção de anomalias calculando métricas ROC-AUC e mapas de erro de reconstrução pixel a pixel.`
  },
  {
    id: 19,
    type: 'custom',
    title: 'Quiz de Consolidação de Conhecimentos',
    subtitle: 'Teste sua compreensão sobre Autoencoders, Bottleneck e Detecção de Anomalias',
    component: <AutoencoderQuizWidget />,
    notes: `Vamos agora testar os conhecimentos adquiridos na aula com o nosso Quiz interativo antes de passarmos para o ambiente de código. Respondam às 5 questões na tela.`
  },
  {
    id: 20,
    type: 'title',
    title: 'Conclusão e Próximos Passos',
    subtitle: 'Prontos para abrir o notebook aula_06_autoencoders.ipynb!',
    instructor: 'Prof. Allan Spadini',
    course: 'Redes Neurais Profundas e Visão Computacional • Instituto Infnet',
    notes: `Parabéns pelo empenho de hoje! Vimos como os Autoencoders transformam dados não-rotulados em representações compactas e como o erro de reconstrução serve como um poderoso detector de anomalias. Na próxima aula, avançaremos para Autoencoders Convolucionais aplicados a compressão e Denoising de imagens de documentos para OCR. Agora, abram o notebook prático e bons estudos!`
  }
];
