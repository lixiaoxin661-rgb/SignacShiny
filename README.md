# SignacShiny

**An interactive web application for downstream analysis of single-cell chromatin accessibility data.**

SignacShiny brings a Signac- and Seurat-based scATAC-seq workflow into an R Shiny interface. Researchers can adjust parameters, explore results, and export figures and tables without writing R code during analysis. It accepts processed scATAC-seq data; read alignment and initial peak calling are performed before import.

## Online Application

[Launch SignacShiny](https://xulabgdpu.cpolar.top/Signacshiny/)

## Workflow

![SignacShiny analysis workflow](www/workflow.svg)

## Features

- **Quality assessment and filtering:** inspect fragment counts, TSS enrichment, nucleosome signal, reads in peaks, and blacklist ratios; select cell-filtering thresholds.
- **Dimensionality reduction and clustering:** perform TF-IDF normalization and SVD/LSI, inspect depth correlations, and explore UMAP or t-SNE embeddings and graph-based clusters.
- **Differential analysis:** compare peaks or gene activity scores using one-versus-rest or pairwise cluster comparisons.
- **Biological interpretation:** calculate gene activity, annotate cell types with SingleR references, visualize genomic regions, and perform GO enrichment.
- **Regulatory analysis and export:** explore motif enrichment, sequence logos, and transcription factor footprints; export supported figures and result tables.

## Local deployment

1. **Download the code:** use **Code → Download ZIP** and extract it, or clone the repository:

   ```bash
   git clone https://github.com/lixiaoxin661-rgb/SignacShiny.git
   ```

2. **Install dependencies:** use **R 4.4.2** and **Bioconductor 3.20**. In R or RStudio, run the code below once. It skips packages already installed.

<details>
<summary>Package installation commands</summary>

```r
cran <- c(
  "bslib", "shiny", "shinyjs", "shinyBS", "shinyWidgets", "shinybusy",
  "shinycssloaders", "shinydashboard", "shinydashboardPlus", "ggplot2",
  "plotly", "patchwork", "cowplot", "dplyr", "purrr", "plyr", "stringr",
  "sp", "Matrix", "ggseqlogo", "matrixStats", "data.table", "DT",
  "irlba", "systemfonts", "ggforce", "scatterpie", "digest", "BiocManager"
)
missing <- setdiff(cran, rownames(installed.packages()))
if (length(missing)) install.packages(missing)

if (as.character(BiocManager::version()) != "3.20") {
  BiocManager::install(version = "3.20", ask = FALSE, update = FALSE)
}
bioc <- c(
  "MAST", "Seurat", "Signac", "SingleR", "SingleCellExperiment",
  "BiocFileCache", "AnnotationHub", "SummarizedExperiment", "Biobase",
  "MatrixGenerics", "S4Vectors", "IRanges", "GenomeInfoDb", "GenomicRanges",
  "BiocGenerics", "XVector", "Biostrings", "BiocIO", "rtracklayer",
  "BSgenome", "BSgenome.Hsapiens.UCSC.hg19", "GenomicFeatures",
  "AnnotationDbi", "AnnotationFilter", "ensembldb", "EnsDb.Hsapiens.v75",
  "EnsDb.Hsapiens.v86", "EnsDb.Mmusculus.v79", "org.Hs.eg.db",
  "org.Mm.eg.db", "GO.db", "BSgenome.Hsapiens.UCSC.hg38",
  "BSgenome.Hsapiens.NCBI.GRCh38", "BSgenome.Mmusculus.UCSC.mm10",
  "HDO.db", "clusterProfiler", "JASPAR2020", "TFBSTools",
  "motifmatchr", "celldex"
)
missing <- setdiff(bioc, rownames(installed.packages()))
if (length(missing)) BiocManager::install(missing, ask = FALSE, update = FALSE)
```

</details>

3. **Run the app:** in RStudio, run the line below and select `app.R` from the extracted folder. The app opens in your browser.

   ```r
   shiny::runApp(dirname(file.choose()), launch.browser = TRUE)
   ```

   On a remote server, run from the cloned project folder:

   ```bash
   R -e 'shiny::runApp(".", launch.browser=FALSE)'
   ```

   Shiny prints the address in the terminal. In VS Code Remote-SSH, open the forwarded link from the **Ports** panel.

4. **Upload data:** choose **Custom Data** and provide a peak matrix, fragments (`.tsv.gz`), its index (`.tbi`), and metadata (`.csv`). Click **Start** after all uploads finish.

**Note:** The package list is based on the source code; a fresh installation of every package and feature has not been verified. The repository does not include processed Example Data or saved SingleR reference objects.
