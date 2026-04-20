# Journal Entry

```base
filters:
  and:
    - 'file.ext == "md"'
    - 'categories.contains(this)'
    - 'file.path != this.file.path'
views:
  - type: table
    name: Notes
    properties:
      file.name:
        displayName: Title
      subjects:
        displayName: Subjects
      status:
        displayName: Status
      date:
        displayName: Date
    order:
      - date
      - file.name
```
