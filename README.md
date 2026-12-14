# SignacShiny

**An interactive web application for downstream analysis of single-cell chromatin accessibility data.**

SignacShiny brings a Signac- and Seurat-based scATAC-seq workflow into an R Shiny interface. Researchers can adjust parameters, explore results, and export figures and tables without writing R code during analysis. It accepts processed scATAC-seq data; read alignment and initial peak calling are performed before import.

## Online Application

The Shiny application is available at [https://xulabgdpu.cpolar.top/Signacshiny/](https://xulabgdpu.cpolar.top/Signacshiny/).

## Workflow

![SignacShiny analysis workflow](www/workflow.svg)

## Features

- **Quality assessment and filtering:** inspect fragment counts, TSS enrichment, nucleosome signal, reads in peaks, and blacklist ratios; select cell-filtering thresholds.
- **Dimensionality reduction and clustering:** perform TF-IDF normalization and SVD/LSI, inspect depth correlations, and explore UMAP or t-SNE embeddings and graph-based clusters.
- **Differential analysis:** compare peaks or gene activity scores using one-versus-rest or pairwise cluster comparisons.
- **Biological interpretation:** calculate gene activity, annotate cell types with SingleR references, visualize genomic regions, and perform GO enrichment.
- **Regulatory analysis and export:** explore motif enrichment, sequence logos, and transcription factor footprints; export supported figures and result tables.

## Local deployment

**1. Get the code (choose one option).**

- **On your own computer:** click **Code → Download ZIP** at the top of this repository, then extract it. Open the extracted folder containing `app.R`. The ZIP contains the `main` branch as it was when you downloaded it; download a new ZIP if you want later changes.
- **On a server:** run the following command in a terminal. It creates a `SignacShiny` folder. Later, run `git pull` inside that folder to update the code.

```bash
git clone https://github.com/lixiaoxin661-rgb/SignacShiny.git
```

These are two ways to obtain the same code. **Choose one; you do not need to download both.**

**2. Install R and packages (once per R installation).** Install **R 4.4.2** and, for desktop use, RStudio. Open the RStudio Console (or an R session on the server), expand the block below, and run all of its R code. It installs only packages that are missing. Package installation needs internet access and can take some time; it is separate from downloading the project code.

<details>
<summary>Show the package installation code</summary>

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

**3. Start the app.**

- **On your computer:** run the line below in the RStudio Console. When the file picker opens, choose `app.R` in the extracted folder.

```r
shiny::runApp(dirname(file.choose()), launch.browser = TRUE)
```

- **On a server:** open a terminal in the cloned `SignacShiny` folder and run:

```bash
R -e 'shiny::runApp(".", host="127.0.0.1", port=3838, launch.browser=FALSE)'
```

To view the server app from your computer, forward server port `3838` through SSH (for example, VS Code's **Ports** panel), then open the forwarded address.

**4. Add your data.** On the Home page, choose **Custom Data** and upload the peak matrix, fragments file (`.tsv.gz`), matching index (`.tbi`), and cell metadata (`.csv`). Choose the matching species/reference dataset. Click **Start** when all four uploads finish.

The ZIP and Git clone contain the same source files. Neither includes processed **Example Data** or saved SingleR reference objects; those options need separate data files. You can start with your own files under **Custom Data**.
