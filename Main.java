Flux.range(1, 100)
    .limitRate(10)
    .subscribe(
        item -> System.out.println("Processing: " + item),
        error -> System.out.println("Error: " + error),
        () -> System.out.println("Completed")
    );