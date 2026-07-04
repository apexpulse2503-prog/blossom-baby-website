# Scalability plan

The foundation targets more than 10 million accounts, 100 countries, hundreds of
millions of page views and a billion monthly media requests. These are design targets,
not current traffic claims.

## Scaling sequence

1. Serve the localized public site and immutable assets from a global CDN.
2. Keep APIs stateless and autoscale them independently from background workers.
3. Use database connection pooling, query budgets and read replicas before sharding.
4. Partition high-volume analytics and log data by time; move reporting to a
   warehouse when operational queries and analytics workloads diverge.
5. Use durable queues to absorb spikes in email, media, indexing, reports and AI work.
6. Deliver originals from object storage and optimized variants through regional CDN
   edges and adaptive video streaming.
7. Index search by locale, visibility and tenant, with asynchronous reindexing.
8. Begin with tenant keys and row-level isolation; move high-volume or regulated
   enterprise tenants to dedicated databases and buckets when required.

Capacity and load tests must establish real limits before launch. Autoscaling is
driven by latency, queue age and saturation—not CPU alone.
