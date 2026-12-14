# SignacShiny

**An interactive web application for downstream analysis of single-cell chromatin accessibility data.**

SignacShiny brings a Signac- and Seurat-based scATAC-seq workflow into an R Shiny interface. Researchers can adjust parameters, explore results, and export figures and tables without writing R code during analysis. It accepts processed scATAC-seq data; read alignment and initial peak calling are performed before import.

## Online Application

The Shiny application is available at [https://xulabgdpu.cpolar.top/Signacshiny/](https://xulabgdpu.cpolar.top/Signacshiny/).

[Releases](https://github.com/lixiaoxin661-rgb/SignacShiny/releases) · [Data requirements](data/README.md) · [Issues](https://github.com/lixiaoxin661-rgb/SignacShiny/issues)

## Workflow

![SignacShiny analysis workflow](www/workflow.svg)

## Features

- **Quality assessment and filtering:** inspect fragment counts, TSS enrichment, nucleosome signal, reads in peaks, and blacklist ratios; select cell-filtering thresholds.
- **Dimensionality reduction and clustering:** perform TF-IDF normalization and SVD/LSI, inspect depth correlations, and explore UMAP or t-SNE embeddings and graph-based clusters.
- **Differential analysis:** compare peaks or gene activity scores using one-versus-rest or pairwise cluster comparisons.
- **Biological interpretation:** calculate gene activity, annotate cell types with SingleR references, visualize genomic regions, and perform GO enrichment.
- **Regulatory analysis and export:** explore motif enrichment, sequence logos, and transcription factor footprints; export supported figures and result tables.

## Local deployment

**1. Download the code.** Click **Code → Download ZIP** on this repository page and extract the ZIP. The extracted folder should contain `app.R`, `ui.R`, `server.R`, and `global.R`.

**2. Install R and the packages.** Install **R 4.4.2** and RStudio. Open RStudio, paste the entire block below into the **Console**, and wait for the `>` prompt to return. An internet connection is required for this installation step.

```r
install.packages(c(
  "bslib", "shiny", "shinyjs", "shinyBS", "shinyWidgets", "shinybusy",
  "shinycssloaders", "shinydashboard", "shinydashboardPlus", "ggplot2",
  "plotly", "patchwork", "cowplot", "dplyr", "purrr", "plyr", "stringr",
  "sp", "Matrix", "ggseqlogo", "matrixStats", "data.table", "DT",
  "irlba", "systemfonts", "ggforce", "scatterpie", "digest",
  "BiocManager"
))
BiocManager::install(version = "3.20", ask = FALSE)
BiocManager::install(c(
  "MAST", "Seurat", "Signac", "SingleR", "SingleCellExperiment",
  "BiocFileCache", "AnnotationHub", "SummarizedExperiment", "Biobase",
  "MatrixGenerics", "S4Vectors", "IRanges", "GenomeInfoDb", "GenomicRanges",
  "BiocGenerics", "XVector", "Biostrings", "BiocIO", "rtracklayer",
  "BSgenome", "BSgenome.Hsapiens.UCSC.hg19", "GenomicFeatures",
  "AnnotationDbi", "AnnotationFilter", "ensembldb", "EnsDb.Hsapiens.v75",
  "EnsDb.Hsapiens.v86", "EnsDb.Mmusculus.v79", "org.Hs.eg.db",
  "org.Mm.eg.db", "GO.db", "BSgenome.Hsapiens.UCSC.hg38",
  "BSgenome.Hsapiens.NCBI.GRCh38", "BSgenome.Mmusculus.UCSC.mm10",
  "HDO.db", "clusterProfiler", "JASPAR2020", "TFBSTools", "motifmatchr",
  "celldex"
), ask = FALSE, update = FALSE)
```

**3. Start the application.** Paste this line into the RStudio Console. In the file picker, select `app.R` from the extracted folder:

```r
shiny::runApp(dirname(file.choose()), launch.browser = TRUE)
```

**4. Upload your data.** On the Home page, choose **Custom Data**. Select a peak matrix, a fragments `.tsv.gz` file, its matching `.tbi` index, and cell metadata `.csv`. Choose the matching species/reference dataset. Click **Start** after all four uploads complete.

The source ZIP does **not** include the processed PBMC **Example Data**, cached QC plots, or saved SingleR reference objects. These features need the separate files listed under [Data requirements](data/README.md). You can launch the app and use your own input files without the Example Data files.

## Authors

Siwen Xu — siwxu@gdpu.edu.cn  
Li Xiaoxin — 2400507119@stu.gdpu.edu.cn

For software questions and reproducible bug reports, please [open an issue](https://github.com/lixiaoxin661-rgb/SignacShiny/issues).

## Citation

When using SignacShiny, cite this repository and the release version or commit used in your analysis. Also cite the underlying methods and packages used in your workflow. A publication citation will be added when available.

## License

SignacShiny is distributed under the [MIT License](LICENSE). Existing copyright notices and project history are retained.
