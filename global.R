suppressPackageStartupMessages(library(shiny))
suppressPackageStartupMessages(library(DT))
suppressPackageStartupMessages(library(data.table))
suppressPackageStartupMessages(library(Matrix))

suppressPackageStartupMessages(library(shinycssloaders))
suppressPackageStartupMessages(library(shinybusy))
suppressPackageStartupMessages(library(shinyWidgets))
suppressPackageStartupMessages(library(SingleR))
suppressPackageStartupMessages(library(plyr))

suppressPackageStartupMessages(library(GenomicRanges))
suppressPackageStartupMessages(library(Signac))
suppressPackageStartupMessages(library(Seurat))
suppressPackageStartupMessages(library(irlba))
suppressPackageStartupMessages(library(dplyr))
suppressPackageStartupMessages(library(purrr))
# suppressPackageStartupMessages(library(Matrix))
# suppressPackageStartupMessages(library(openxlsx))
suppressPackageStartupMessages(library(shinyBS))
suppressPackageStartupMessages(library(ggplot2))
suppressPackageStartupMessages(library(plotly))

suppressPackageStartupMessages(library(cowplot))
suppressPackageStartupMessages(library(patchwork))
suppressPackageStartupMessages(library(stringr))
# suppressPackageStartupMessages(library(gridExtra))

suppressPackageStartupMessages(library(JASPAR2020))
# suppressPackageStartupMessages(library(TFBSTools) # 会报错
# suppressPackageStartupMessages(library(monocle3))
# suppressPackageStartupMessages(library(motifmatchr))
suppressPackageStartupMessages(library(clusterProfiler))
suppressPackageStartupMessages(library(data.table))
suppressPackageStartupMessages(library(EnsDb.Hsapiens.v75))
suppressPackageStartupMessages(library(EnsDb.Hsapiens.v86))
suppressPackageStartupMessages(library(EnsDb.Mmusculus.v79))
#suppressPackageStartupMessages(library(BSgenome.Hsapiens.UCSC.hg19))
# suppressPackageStartupMessages(library(BSgenome.Hsapiens.UCSC.hg38))
# suppressPackageStartupMessages(library(BSgenome.Mmusculus.UCSC.mm10))

cat("Finish library Necessary Packages!\n")

# Plot enriched GO terms by ontology.
plot_GO_bar <- function(
    go_result,
    display_number = c(10, 10, 10),
    title = "GO Terms Enrichment") {

  go_result <- as.data.frame(go_result)

  required_columns <- c(
    "ID", "Description", "Count",
    "ONTOLOGY", "pvalue"
  )

  if (!all(required_columns %in% colnames(go_result))) {
    stop("Invalid GO enrichment result.", call. = FALSE)
  }

  if (length(display_number) != 3L ||
      any(!is.finite(display_number)) ||
      any(display_number < 0)) {
    stop("Invalid GO display limits.", call. = FALSE)
  }

  ontologies <- c("BP", "CC", "MF")

  ontology_labels <- c(
    "Biological Process",
    "Cellular Component",
    "Molecular Function"
  )

  selected <- lapply(seq_along(ontologies), function(i) {

    terms <- go_result[
      which(go_result$ONTOLOGY == ontologies[i]),
      ,
      drop = FALSE
    ]

    terms <- terms[
      order(terms$pvalue),
      ,
      drop = FALSE
    ]

    terms <- utils::head(
      terms,
      as.integer(display_number[i])
    )

    terms$type <- rep(
      ontology_labels[i],
      nrow(terms)
    )

    terms
  })

  go_enrich <- do.call(rbind, selected)

  if (nrow(go_enrich) == 0L) {
    return(
      ggplot2::ggplot() +
        ggplot2::theme_void() +
        ggplot2::labs(
          title = title,
          subtitle = "No enriched GO terms to display."
        )
    )
  }

  go_enrich$type <- factor(
    go_enrich$type,
    levels = ontology_labels
  )

  go_enrich$term_id <- make.unique(
    as.character(go_enrich$ID)
  )

  term_labels <- stats::setNames(
    as.character(go_enrich$Description),
    go_enrich$term_id
  )

  go_enrich$term_id <- factor(
    go_enrich$term_id,
    levels = go_enrich$term_id
  )

  ggplot2::ggplot(
    go_enrich,
    ggplot2::aes(
      x = term_id,
      y = Count,
      fill = type
    )
  ) +
    ggplot2::geom_col(width = 0.8) +
    ggplot2::scale_fill_manual(
      values = c(
        "#FBDF9D",
        "#C6DC89",
        "#CEBAF0"
      )
    ) +
    ggplot2::scale_x_discrete(
      labels = function(x) {
        stringr::str_wrap(
          unname(term_labels[x]),
          width = 60
        )
      }
    ) +
    ggplot2::labs(
      x = NULL,
      y = "Counts",
      title = title,
      fill = NULL
    ) +
    ggplot2::theme_bw() +
    ggplot2::theme(
      text = ggplot2::element_text(size = 20),
      plot.title = ggplot2::element_text(hjust = 0.5),
      legend.position = "top"
    ) +
    ggplot2::coord_flip()
}
# options(future.plan = future::multiprocess, future.workers = 10)
# plan("multiprocess", workers = 10)
# options(future.globals.maxSize = 40000 * 1024^2) 
# future::plan("multiprocess", workers = 10)
options(shiny.maxRequestSize = 100000000000 * 1024^2)


# pbmc<-readRDS("")
