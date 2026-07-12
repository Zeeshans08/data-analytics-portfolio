function ProjectFilters({ domains, activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {domains.map((domain) => (
        <button
          key={domain}
          onClick={() => onFilterChange(domain)}
          className={
            activeFilter === domain
              ? 'px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] text-white transition-all'
              : 'px-4 py-2 rounded-full text-sm font-medium bg-black/5 dark:bg-white/5 text-black/60 dark:text-white/60 hover:bg-black/10 dark:hover:bg-white/10 transition-all'
          }
        >
          {domain}
        </button>
      ))}
    </div>
  )
}

export default ProjectFilters